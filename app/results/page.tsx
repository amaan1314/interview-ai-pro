'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
  ResponsiveContainer, Tooltip
} from 'recharts';
import {
  Brain, Trophy, TrendingUp, AlertCircle, CheckCircle2,
  Lightbulb, BookOpen, ArrowRight, FileText, RotateCcw,
  Target, Zap, Star
} from 'lucide-react';
import Link from 'next/link';
import { CandidateSetup, InterviewEvaluation } from '@/lib/types';
import { getScoreColor, getScoreLabel, getHiringBadgeColor, formatDate } from '@/lib/utils';

// ===== Animated Counter =====
function AnimatedCounter({ value, duration = 2000 }: { value: number; duration?: number }) {
  const [count, setCount] = useState(0);
  const startTimeRef = useRef<number | null>(null);
  const frameRef = useRef<number | null>(null);

  useEffect(() => {
    const animate = (timestamp: number) => {
      if (!startTimeRef.current) startTimeRef.current = timestamp;
      const elapsed = timestamp - startTimeRef.current;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * value));
      if (progress < 1) frameRef.current = requestAnimationFrame(animate);
    };
    frameRef.current = requestAnimationFrame(animate);
    return () => { if (frameRef.current) cancelAnimationFrame(frameRef.current); };
  }, [value, duration]);

  return <>{count}</>;
}

// ===== Score Ring =====
function ScoreRing({ score, size = 180 }: { score: number; size?: number }) {
  const radius = 70;
  const circumference = 2 * Math.PI * radius;
  const color = getScoreColor(score);

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox="0 0 180 180" className="-rotate-90">
        {/* Background ring */}
        <circle cx="90" cy="90" r={radius} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="10" />
        {/* Score ring */}
        <motion.circle
          cx="90" cy="90" r={radius} fill="none"
          stroke="url(#mainScoreGrad)" strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: circumference * (1 - score / 100) }}
          transition={{ duration: 2, ease: 'easeOut', delay: 0.3 }}
        />
        <defs>
          <linearGradient id="mainScoreGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#8B5CF6" />
            <stop offset="100%" stopColor="#3B82F6" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-heading text-5xl font-bold text-white">
          <AnimatedCounter value={score} />
        </span>
        <span className="text-white/40 text-sm mt-1">/ 100</span>
      </div>
    </div>
  );
}

// ===== Category Progress Bar =====
function CategoryBar({ label, score, delay = 0 }: { label: string; score: number; delay?: number }) {
  const color = getScoreColor(score);
  return (
    <div>
      <div className="flex justify-between items-center mb-2">
        <span className="text-white/70 text-sm">{label}</span>
        <div className="flex items-center gap-2">
          <span className="text-white font-semibold text-sm">{score}</span>
          <span className="text-white/30 text-xs">/ 100</span>
        </div>
      </div>
      <div className="h-2 bg-white/[0.06] rounded-full overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          style={{ background: `linear-gradient(90deg, ${color}, ${color}aa)` }}
          initial={{ width: 0 }}
          animate={{ width: `${score}%` }}
          transition={{ duration: 1.2, delay, ease: 'easeOut' }}
        />
      </div>
    </div>
  );
}

// ===== Custom Radar Tooltip =====
const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload?.length) {
    return (
      <div className="glass-card rounded-xl px-3 py-2 text-sm">
        <p className="text-white font-medium">{payload[0].payload.subject}</p>
        <p className="text-purple-400">{payload[0].value}/100</p>
      </div>
    );
  }
  return null;
};

// ===== Main Results Page =====
export default function ResultsPage() {
  const router = useRouter();
  const [evaluation, setEvaluation] = useState<InterviewEvaluation | null>(null);
  const [candidate, setCandidate] = useState<CandidateSetup | null>(null);
  const [completedAt, setCompletedAt] = useState<string>('');

  useEffect(() => {
    const evalData = sessionStorage.getItem('interviewEvaluation');
    const candidateData = sessionStorage.getItem('candidateSetup');
    const completedAtData = sessionStorage.getItem('interviewCompletedAt');

    if (!evalData || !candidateData) {
      router.push('/setup');
      return;
    }

    setEvaluation(JSON.parse(evalData));
    setCandidate(JSON.parse(candidateData));
    setCompletedAt(completedAtData ? formatDate(completedAtData) : formatDate(new Date().toISOString()));
  }, [router]);

  if (!evaluation || !candidate) {
    return (
      <div className="min-h-screen animated-bg flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-500 to-blue-600 flex items-center justify-center animate-pulse">
            <Brain size={28} className="text-white" />
          </div>
          <p className="text-white/50">Loading results...</p>
        </div>
      </div>
    );
  }

  const radarData = [
    { subject: 'Technical', score: evaluation.categoryScores.technicalKnowledge.score },
    { subject: 'Communication', score: evaluation.categoryScores.communication.score },
    { subject: 'Confidence', score: evaluation.categoryScores.confidence.score },
    { subject: 'Problem Solving', score: evaluation.categoryScores.problemSolving.score },
    { subject: 'Domain', score: evaluation.categoryScores.domainKnowledge.score },
  ];

  const categories = [
    { label: 'Technical Knowledge', score: evaluation.categoryScores.technicalKnowledge.score },
    { label: 'Communication', score: evaluation.categoryScores.communication.score },
    { label: 'Confidence', score: evaluation.categoryScores.confidence.score },
    { label: 'Problem Solving', score: evaluation.categoryScores.problemSolving.score },
    { label: 'Domain Knowledge', score: evaluation.categoryScores.domainKnowledge.score },
  ];

  const hiringColor = getHiringBadgeColor(evaluation.hiringReadiness);
  const scoreLabel = getScoreLabel(evaluation.overallScore);

  return (
    <div className="min-h-screen animated-bg">
      {/* Fixed background orbs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full opacity-[0.12]"
          style={{ background: 'radial-gradient(circle, #8B5CF6, transparent 70%)' }} />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full opacity-[0.10]"
          style={{ background: 'radial-gradient(circle, #3B82F6, transparent 70%)' }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between mb-10"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-blue-600 flex items-center justify-center shadow-lg shadow-purple-500/30">
              <Brain size={20} className="text-white" />
            </div>
            <div>
              <p className="text-white font-semibold font-heading">InterviewAI Pro</p>
              <p className="text-white/40 text-xs">Performance Analytics</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/report" className="flex items-center gap-2 btn-secondary text-white/80 text-sm font-medium px-4 py-2.5 rounded-xl">
              <FileText size={15} />
              View Report
            </Link>
            <Link href="/setup" className="flex items-center gap-2 btn-primary text-white text-sm font-medium px-4 py-2.5 rounded-xl">
              <RotateCcw size={14} />
              New Interview
            </Link>
          </div>
        </motion.div>

        {/* Top row: Score + Radar + Categories */}
        <div className="grid lg:grid-cols-3 gap-6 mb-6">

          {/* Overall Score Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="glass-card rounded-2xl p-8 flex flex-col items-center text-center"
          >
            <p className="text-white/50 text-sm font-medium mb-1">{candidate.fullName}</p>
            <p className="text-white/30 text-xs mb-6">{candidate.targetRole} · {candidate.experienceLevel}</p>

            <ScoreRing score={evaluation.overallScore} />

            <div className="mt-6">
              <p className="font-heading text-2xl font-bold text-white mb-1">{scoreLabel}</p>
              <p className="text-white/40 text-sm mb-4">Overall Performance</p>

              {/* Hiring badge */}
              <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r ${hiringColor} shadow-lg`}>
                <Star size={13} className="text-white" />
                <span className="text-white text-sm font-semibold">{evaluation.hiringReadiness}</span>
              </div>
            </div>
          </motion.div>

          {/* Radar Chart */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="glass-card rounded-2xl p-6"
          >
            <div className="flex items-center gap-2 mb-4">
              <Target size={16} className="text-purple-400" />
              <h3 className="text-white font-semibold text-sm font-heading">Competency Radar</h3>
            </div>
            <ResponsiveContainer width="100%" height={240}>
              <RadarChart data={radarData}>
                <PolarGrid stroke="rgba(255,255,255,0.08)" />
                <PolarAngleAxis
                  dataKey="subject"
                  tick={{ fill: 'rgba(255,255,255,0.5)', fontSize: 11, fontFamily: 'Inter' }}
                />
                <PolarRadiusAxis
                  angle={30} domain={[0, 100]}
                  tick={{ fill: 'rgba(255,255,255,0.3)', fontSize: 9 }}
                />
                <Radar
                  name="Score"
                  dataKey="score"
                  stroke="#8B5CF6"
                  fill="#8B5CF6"
                  fillOpacity={0.2}
                  strokeWidth={2}
                />
                <Tooltip content={<CustomTooltip />} />
              </RadarChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Category Scores */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="glass-card rounded-2xl p-6"
          >
            <div className="flex items-center gap-2 mb-5">
              <BarChartIcon />
              <h3 className="text-white font-semibold text-sm font-heading">Score Breakdown</h3>
            </div>
            <div className="space-y-4">
              {categories.map((cat, i) => (
                <CategoryBar
                  key={cat.label}
                  label={cat.label}
                  score={cat.score}
                  delay={0.4 + i * 0.1}
                />
              ))}
            </div>
          </motion.div>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 + i * 0.08 }}
              className="glass-card rounded-xl p-4 text-center"
            >
              <div className="text-3xl font-bold font-heading mb-1" style={{ color: getScoreColor(cat.score) }}>
                <AnimatedCounter value={cat.score} duration={1500} />
              </div>
              <p className="text-white/40 text-xs leading-tight">{cat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Insights: Strengths + Weaknesses + Learning */}
        <div className="grid md:grid-cols-3 gap-6 mb-6">
          {/* Strengths */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="glass-card rounded-2xl p-6"
          >
            <div className="flex items-center gap-2 mb-4">
              <div className="w-7 h-7 rounded-lg bg-emerald-500/20 flex items-center justify-center">
                <CheckCircle2 size={14} className="text-emerald-400" />
              </div>
              <h3 className="text-white font-semibold text-sm font-heading">Key Strengths</h3>
            </div>
            <ul className="space-y-2.5">
              {evaluation.strengths.map((s, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 + i * 0.08 }}
                  className="flex items-start gap-2.5"
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-2 flex-shrink-0" />
                  <span className="text-white/65 text-sm leading-relaxed">{s}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Weaknesses */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="glass-card rounded-2xl p-6"
          >
            <div className="flex items-center gap-2 mb-4">
              <div className="w-7 h-7 rounded-lg bg-amber-500/20 flex items-center justify-center">
                <AlertCircle size={14} className="text-amber-400" />
              </div>
              <h3 className="text-white font-semibold text-sm font-heading">Areas to Improve</h3>
            </div>
            <ul className="space-y-2.5">
              {evaluation.weaknesses.map((w, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.7 + i * 0.08 }}
                  className="flex items-start gap-2.5"
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-2 flex-shrink-0" />
                  <span className="text-white/65 text-sm leading-relaxed">{w}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Learning Path */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="glass-card rounded-2xl p-6"
          >
            <div className="flex items-center gap-2 mb-4">
              <div className="w-7 h-7 rounded-lg bg-blue-500/20 flex items-center justify-center">
                <BookOpen size={14} className="text-blue-400" />
              </div>
              <h3 className="text-white font-semibold text-sm font-heading">Learning Path</h3>
            </div>
            <ul className="space-y-2.5">
              {evaluation.learningPath.map((step, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.8 + i * 0.08 }}
                  className="flex items-start gap-2.5"
                >
                  <div className="w-5 h-5 rounded-md bg-blue-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-blue-400 text-[10px] font-bold">{i + 1}</span>
                  </div>
                  <span className="text-white/65 text-sm leading-relaxed">{step}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Recommendations + Overall Feedback */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {/* Recommendations */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="glass-card rounded-2xl p-6"
          >
            <div className="flex items-center gap-2 mb-4">
              <div className="w-7 h-7 rounded-lg bg-purple-500/20 flex items-center justify-center">
                <Lightbulb size={14} className="text-purple-400" />
              </div>
              <h3 className="text-white font-semibold text-sm font-heading">Recommendations</h3>
            </div>
            <ul className="space-y-3">
              {evaluation.recommendations.map((rec, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <ArrowRight size={14} className="text-purple-400 mt-1 flex-shrink-0" />
                  <span className="text-white/65 text-sm leading-relaxed">{rec}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Overall Feedback */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            className="glass-card rounded-2xl p-6"
          >
            <div className="flex items-center gap-2 mb-4">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-purple-500/20 to-blue-500/20 flex items-center justify-center">
                <TrendingUp size={14} className="text-purple-400" />
              </div>
              <h3 className="text-white font-semibold text-sm font-heading">AI Assessment</h3>
            </div>
            <p className="text-white/65 text-sm leading-relaxed mb-4">{evaluation.overallFeedback}</p>
            <div className="glass rounded-xl px-4 py-3 border border-white/[0.06]">
              <p className="text-white/40 text-xs mb-1">Hiring Readiness</p>
              <p className="text-white text-sm font-medium">{evaluation.hiringReadinessExplanation}</p>
            </div>
          </motion.div>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link href="/report" className="inline-flex items-center gap-2 btn-primary text-white font-semibold px-7 py-3.5 rounded-xl">
            <FileText size={16} />
            Download Full Report
            <ArrowRight size={15} />
          </Link>
          <Link href="/setup" className="inline-flex items-center gap-2 btn-secondary text-white/70 font-medium px-7 py-3.5 rounded-xl">
            <RotateCcw size={15} />
            Practice Again
          </Link>
        </motion.div>
      </div>
    </div>
  );
}

// Inline bar chart icon
function BarChartIcon() {
  return (
    <div className="w-7 h-7 rounded-lg bg-purple-500/20 flex items-center justify-center">
      <Zap size={14} className="text-purple-400" />
    </div>
  );
}
