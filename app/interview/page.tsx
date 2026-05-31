'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Brain, Send, ChevronRight, Loader2, AlertCircle,
  Clock, MessageSquare
} from 'lucide-react';
import Link from 'next/link';
import { toast } from 'sonner';
import { CandidateSetup, InterviewQuestion, InterviewAnswer } from '@/lib/types';

// ===== Typing Indicator =====
function TypingIndicator() {
  return (
    <div className="flex items-end gap-3 mb-4">
      <div className="w-9 h-9 rounded-full bg-gradient-to-br from-purple-500 to-blue-600 flex items-center justify-center flex-shrink-0 shadow-lg shadow-purple-500/30">
        <Brain size={16} className="text-white" />
      </div>
      <div className="chat-bubble-ai px-4 py-3 max-w-xs">
        <div className="flex items-center gap-1.5">
          <span className="typing-dot" />
          <span className="typing-dot" />
          <span className="typing-dot" />
        </div>
      </div>
    </div>
  );
}

// ===== Chat Message =====
interface ChatMessageProps {
  role: 'ai' | 'user';
  content: string;
  index: number;
}

function ChatMessage({ role, content, index }: ChatMessageProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className={`flex items-end gap-3 mb-4 ${role === 'user' ? 'flex-row-reverse' : ''}`}
    >
      {/* Avatar */}
      {role === 'ai' ? (
        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-purple-500 to-blue-600 flex items-center justify-center flex-shrink-0 shadow-lg shadow-purple-500/30">
          <Brain size={16} className="text-white" />
        </div>
      ) : (
        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-white/20 to-white/10 border border-white/20 flex items-center justify-center flex-shrink-0 text-white font-semibold text-sm">
          U
        </div>
      )}

      {/* Bubble */}
      <div
        className={`max-w-[75%] px-4 py-3 text-sm leading-relaxed ${
          role === 'ai' ? 'chat-bubble-ai text-white/90' : 'chat-bubble-user text-white'
        }`}
      >
        {role === 'ai' && index === 0 && (
          <p className="text-purple-300 text-xs font-medium mb-1.5">AI Interviewer</p>
        )}
        {content}
      </div>
    </motion.div>
  );
}

// ===== Main Interview Page =====
export default function InterviewPage() {
  const router = useRouter();
  const chatEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const [candidate, setCandidate] = useState<CandidateSetup | null>(null);
  const [questions, setQuestions] = useState<InterviewQuestion[]>([]);
  const [answers, setAnswers] = useState<InterviewAnswer[]>([]);
  const [currentAnswer, setCurrentAnswer] = useState('');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [isTyping, setIsTyping] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [showQuestion, setShowQuestion] = useState(false);
  const [chatHistory, setChatHistory] = useState<Array<{ role: 'ai' | 'user'; content: string }>>([]);
  const [error, setError] = useState<string | null>(null);
  const [startTime] = useState(Date.now());
  const [elapsed, setElapsed] = useState(0);

  // Timer
  useEffect(() => {
    const t = setInterval(() => setElapsed(Math.floor((Date.now() - startTime) / 1000)), 1000);
    return () => clearInterval(t);
  }, [startTime]);

  const formatTime = (s: number) => `${Math.floor(s / 60)}:${(s % 60).toString().padStart(2, '0')}`;

  // Load candidate + questions
  useEffect(() => {
    const stored = sessionStorage.getItem('candidateSetup');
    if (!stored) {
      router.push('/setup');
      return;
    }
    const candidateData: CandidateSetup = JSON.parse(stored);
    setCandidate(candidateData);

    const fetchQuestions = async () => {
      try {
        const res = await fetch('/api/interview/questions', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ candidate: candidateData }),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error);
        setQuestions(data.questions);

        // Greeting
        setIsTyping(true);
        await new Promise(r => setTimeout(r, 1500));
        setIsTyping(false);
        setChatHistory([{
          role: 'ai',
          content: `Hello ${candidateData.fullName}! 👋 I'm your AI interviewer today. I'll be asking you 5 questions for the ${candidateData.targetRole} position. Take your time with each answer — there's no rush. Let's begin!`,
        }]);

        // First question after delay
        await new Promise(r => setTimeout(r, 800));
        setIsTyping(true);
        await new Promise(r => setTimeout(r, 1200));
        setIsTyping(false);
        setShowQuestion(true);

      } catch (err) {
        setError('Failed to load interview questions. Please try again.');
        toast.error('Failed to load questions');
      } finally {
        setIsLoading(false);
      }
    };

    fetchQuestions();
  }, [router]);

  // Add question to chat when index changes
  useEffect(() => {
    if (showQuestion && questions.length > 0 && currentQuestionIndex < questions.length) {
      const q = questions[currentQuestionIndex];
      setChatHistory(prev => [...prev, {
        role: 'ai',
        content: `**Question ${currentQuestionIndex + 1}/5** — ${q.category}\n\n${q.question}`,
      }]);
      setShowQuestion(false);
    }
  }, [showQuestion, questions, currentQuestionIndex]);

  // Auto-scroll
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatHistory, isTyping]);

  const handleSubmitAnswer = async () => {
    if (!currentAnswer.trim() || isSubmitting) return;
    if (currentAnswer.trim().length < 10) {
      toast.error('Please provide a more detailed answer');
      return;
    }

    const q = questions[currentQuestionIndex];
    const answer: InterviewAnswer = {
      questionId: q.id,
      question: q.question,
      answer: currentAnswer.trim(),
      category: q.category,
    };

    setIsSubmitting(true);

    // Add user answer to chat
    setChatHistory(prev => [...prev, { role: 'user', content: currentAnswer.trim() }]);
    const newAnswers = [...answers, answer];
    setAnswers(newAnswers);
    setCurrentAnswer('');

    const isLast = currentQuestionIndex === questions.length - 1;

    if (isLast) {
      // Evaluate
      setIsEvaluating(true);
      setIsTyping(true);
      await new Promise(r => setTimeout(r, 1000));
      setIsTyping(false);
      setChatHistory(prev => [...prev, {
        role: 'ai',
        content: "Thank you for completing the interview! 🎉 I'm analyzing your responses now. This will take just a moment...",
      }]);

      try {
        const res = await fetch('/api/interview/evaluate', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ candidate, answers: newAnswers }),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error);

        sessionStorage.setItem('interviewEvaluation', JSON.stringify(data.evaluation));
        sessionStorage.setItem('interviewAnswers', JSON.stringify(newAnswers));
        sessionStorage.setItem('interviewCompletedAt', new Date().toISOString());

        await new Promise(r => setTimeout(r, 1000));
        toast.success('Interview complete! Redirecting to results...');
        router.push('/results');
      } catch {
        toast.error('Evaluation failed. Please try again.');
        setIsEvaluating(false);
      }
    } else {
      // Next question
      await new Promise(r => setTimeout(r, 500));
      setIsTyping(true);
      await new Promise(r => setTimeout(r, 1200));
      setIsTyping(false);

      const nextIndex = currentQuestionIndex + 1;
      setCurrentQuestionIndex(nextIndex);
      setShowQuestion(true);
    }

    setIsSubmitting(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
      handleSubmitAnswer();
    }
  };

  const progress = questions.length > 0 ? ((currentQuestionIndex) / questions.length) * 100 : 0;

  // ===== Loading State =====
  if (isLoading) {
    return (
      <div className="min-h-screen animated-bg flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center"
        >
          <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-purple-500 to-blue-600 flex items-center justify-center shadow-2xl shadow-purple-500/40 animate-pulse-glow">
            <Brain size={36} className="text-white" />
          </div>
          <h2 className="font-heading text-2xl font-bold text-white mb-3">Preparing Your Interview</h2>
          <p className="text-white/50 mb-6">Generating personalized questions...</p>
          <div className="flex items-center justify-center gap-2">
            <Loader2 size={18} className="text-purple-400 animate-spin" />
            <span className="text-purple-400 text-sm font-medium">Loading</span>
          </div>
        </motion.div>
      </div>
    );
  }

  // ===== Error State =====
  if (error) {
    return (
      <div className="min-h-screen animated-bg flex items-center justify-center p-4">
        <div className="glass-card rounded-2xl p-8 max-w-md text-center">
          <AlertCircle size={40} className="text-red-400 mx-auto mb-4" />
          <h2 className="font-heading text-xl font-bold text-white mb-3">Something went wrong</h2>
          <p className="text-white/50 mb-6 text-sm">{error}</p>
          <Link href="/setup" className="inline-flex btn-primary text-white font-medium px-6 py-3 rounded-xl text-sm">
            Try Again
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen animated-bg flex flex-col">
      {/* Header */}
      <div className="glass border-b border-white/[0.06] px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-purple-500 to-blue-600 flex items-center justify-center shadow-lg shadow-purple-500/30">
            <Brain size={17} className="text-white" />
          </div>
          <div>
            <p className="text-white font-semibold text-sm font-heading">InterviewAI Pro</p>
            <p className="text-white/40 text-xs">{candidate?.targetRole} Interview</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          {/* Timer */}
          <div className="flex items-center gap-1.5 glass px-3 py-1.5 rounded-lg">
            <Clock size={13} className="text-white/40" />
            <span className="text-white/60 text-xs font-mono">{formatTime(elapsed)}</span>
          </div>

          {/* Question counter */}
          <div className="flex items-center gap-1.5 glass px-3 py-1.5 rounded-lg">
            <MessageSquare size={13} className="text-purple-400" />
            <span className="text-white/70 text-xs font-medium">
              Q {Math.min(currentQuestionIndex + 1, questions.length)}/{questions.length}
            </span>
          </div>
        </div>
      </div>

      {/* Progress bar */}
      <div className="h-1 bg-white/[0.04]">
        <motion.div
          className="h-full progress-bar"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        />
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col max-w-4xl mx-auto w-full px-4">
        {/* Chat area */}
        <div className="flex-1 overflow-y-auto py-8 space-y-1">
          <AnimatePresence>
            {chatHistory.map((msg, i) => (
              <ChatMessage
                key={i}
                role={msg.role}
                content={msg.content.replace(/\*\*(.*?)\*\*/g, '$1')}
                index={i}
              />
            ))}
          </AnimatePresence>

          {isTyping && <TypingIndicator />}

          {isEvaluating && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-8"
            >
              <div className="inline-flex items-center gap-3 glass px-6 py-3 rounded-xl">
                <Loader2 size={16} className="text-purple-400 animate-spin" />
                <span className="text-white/60 text-sm">AI is evaluating your performance...</span>
              </div>
            </motion.div>
          )}

          <div ref={chatEndRef} />
        </div>

        {/* Input area */}
        {!isEvaluating && !isLoading && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="pb-6"
          >
            <div className="glass-card rounded-2xl p-4">
              <textarea
                ref={textareaRef}
                value={currentAnswer}
                onChange={e => setCurrentAnswer(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Type your answer here... (Ctrl+Enter to submit)"
                rows={4}
                disabled={isSubmitting || isTyping}
                className="w-full bg-transparent text-white placeholder-white/25 text-sm resize-none outline-none leading-relaxed"
              />
              <div className="flex items-center justify-between mt-3 pt-3 border-t border-white/[0.06]">
                <div className="flex items-center gap-3">
                  <span className={`text-xs ${currentAnswer.length > 500 ? 'text-amber-400' : 'text-white/30'}`}>
                    {currentAnswer.length} characters
                  </span>
                  {currentAnswer.length < 10 && currentAnswer.length > 0 && (
                    <span className="text-xs text-white/30">min. 10 chars</span>
                  )}
                </div>
                <motion.button
                  onClick={handleSubmitAnswer}
                  disabled={!currentAnswer.trim() || currentAnswer.trim().length < 10 || isSubmitting || isTyping}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex items-center gap-2 btn-primary text-white text-sm font-semibold px-5 py-2.5 rounded-xl disabled:opacity-40 disabled:cursor-not-allowed disabled:transform-none"
                >
                  {isSubmitting ? (
                    <Loader2 size={15} className="animate-spin" />
                  ) : (
                    <>
                      {currentQuestionIndex < questions.length - 1 ? (
                        <>Submit <ChevronRight size={15} /></>
                      ) : (
                        <>Finish Interview <Send size={15} /></>
                      )}
                    </>
                  )}
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
