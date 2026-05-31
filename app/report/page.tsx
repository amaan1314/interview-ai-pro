'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  Brain, Download, Printer, ArrowLeft, CheckCircle2,
  AlertCircle, Calendar, User, Briefcase, Award, Star,
  ChevronDown, ChevronUp
} from 'lucide-react';
import Link from 'next/link';
import { CandidateSetup, InterviewEvaluation, InterviewAnswer } from '@/lib/types';
import { getScoreColor, getScoreLabel, getHiringBadgeColor, formatDate } from '@/lib/utils';

function ScoreBadge({ score }: { score: number }) {
  const color = getScoreColor(score);
  return (
    <span
      className="inline-flex items-center justify-center w-12 h-7 rounded-lg text-xs font-bold text-white"
      style={{ backgroundColor: `${color}30`, border: `1px solid ${color}60`, color }}
    >
      {score}
    </span>
  );
}

export default function ReportPage() {
  const router = useRouter();
  const [evaluation, setEvaluation] = useState<InterviewEvaluation | null>(null);
  const [candidate, setCandidate] = useState<CandidateSetup | null>(null);
  const [answers, setAnswers] = useState<InterviewAnswer[]>([]);
  const [completedAt, setCompletedAt] = useState('');
  const [expandedQ, setExpandedQ] = useState<number | null>(null);

  useEffect(() => {
    const evalData = sessionStorage.getItem('interviewEvaluation');
    const candidateData = sessionStorage.getItem('candidateSetup');
    const answersData = sessionStorage.getItem('interviewAnswers');
    const completedAtData = sessionStorage.getItem('interviewCompletedAt');

    if (!evalData || !candidateData) {
      router.push('/setup');
      return;
    }

    setEvaluation(JSON.parse(evalData));
    setCandidate(JSON.parse(candidateData));
    setAnswers(answersData ? JSON.parse(answersData) : []);
    setCompletedAt(completedAtData ? formatDate(completedAtData) : formatDate(new Date().toISOString()));
  }, [router]);

  const handlePrint = () => window.print();

  const handleDownload = () => {
    window.print();
  };

  if (!evaluation || !candidate) {
    return (
      <div className="min-h-screen animated-bg flex items-center justify-center">
        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-500 to-blue-600 flex items-center justify-center animate-pulse">
          <Brain size={28} className="text-white" />
        </div>
      </div>
    );
  }

  const categories = [
    { label: 'Technical Knowledge', score: evaluation.categoryScores.technicalKnowledge.score, feedback: evaluation.categoryScores.technicalKnowledge.feedback },
    { label: 'Communication', score: evaluation.categoryScores.communication.score, feedback: evaluation.categoryScores.communication.feedback },
    { label: 'Confidence', score: evaluation.categoryScores.confidence.score, feedback: evaluation.categoryScores.confidence.feedback },
    { label: 'Problem Solving', score: evaluation.categoryScores.problemSolving.score, feedback: evaluation.categoryScores.problemSolving.feedback },
    { label: 'Domain Knowledge', score: evaluation.categoryScores.domainKnowledge.score, feedback: evaluation.categoryScores.domainKnowledge.feedback },
  ];

  return (
    <div className="min-h-screen animated-bg">
      {/* No-print background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden no-print">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full opacity-10"
          style={{ background: 'radial-gradient(circle, #8B5CF6, transparent 70%)' }} />
      </div>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 py-10">
        {/* Action bar (hidden on print) */}
        <div className="no-print flex items-center justify-between mb-8">
          <Link href="/results" className="flex items-center gap-2 text-white/50 hover:text-white text-sm transition-colors">
            <ArrowLeft size={16} />
            Back to Analytics
          </Link>
          <div className="flex items-center gap-3">
            <button
              onClick={handlePrint}
              className="flex items-center gap-2 btn-secondary text-white/80 text-sm font-medium px-4 py-2.5 rounded-xl"
            >
              <Printer size={15} />
              Print Report
            </button>
            <button
              onClick={handleDownload}
              className="flex items-center gap-2 btn-primary text-white text-sm font-medium px-4 py-2.5 rounded-xl"
            >
              <Download size={15} />
              Download PDF
            </button>
          </div>
        </div>

        {/* Report Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card rounded-2xl overflow-hidden"
        >
          {/* Report Header */}
          <div className="bg-gradient-to-r from-purple-600/20 via-blue-600/15 to-purple-600/20 border-b border-white/[0.08] p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-blue-600 flex items-center justify-center">
                    <Brain size={20} className="text-white" />
                  </div>
                  <div>
                    <p className="text-white font-heading font-bold text-lg">InterviewAI Pro</p>
                    <p className="text-white/40 text-xs">Interview Performance Report</p>
                  </div>
                </div>

                <h1 className="font-heading text-3xl font-bold text-white mb-2">
                  {candidate.fullName}
                </h1>
                <div className="flex flex-wrap items-center gap-3 text-sm text-white/50">
                  <span className="flex items-center gap-1.5">
                    <Briefcase size={13} />
                    {candidate.targetRole}
                  </span>
                  <span className="text-white/20">·</span>
                  <span className="flex items-center gap-1.5">
                    <User size={13} />
                    {candidate.experienceLevel} Level
                  </span>
                  <span className="text-white/20">·</span>
                  <span className="flex items-center gap-1.5">
                    <Calendar size={13} />
                    {completedAt}
                  </span>
                </div>
              </div>

              {/* Score */}
              <div className="text-right flex-shrink-0">
                <div className="text-6xl font-heading font-bold gradient-text mb-1">
                  {evaluation.overallScore}
                </div>
                <p className="text-white/50 text-sm">Overall Score</p>
                <div className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gradient-to-r ${getHiringBadgeColor(evaluation.hiringReadiness)} mt-2`}>
                  <Star size={12} className="text-white" />
                  <span className="text-white text-xs font-semibold">{evaluation.hiringReadiness}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="p-8 space-y-8">
            {/* Skills */}
            <div>
              <h2 className="font-heading text-sm font-semibold text-white/50 uppercase tracking-wider mb-3">Skills Assessed</h2>
              <div className="flex flex-wrap gap-2">
                {candidate.skills.map(skill => (
                  <span key={skill} className="px-3 py-1.5 glass border border-purple-500/20 rounded-lg text-white/70 text-xs font-medium">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Category Scores Table */}
            <div>
              <h2 className="font-heading text-sm font-semibold text-white/50 uppercase tracking-wider mb-4">Competency Scores</h2>
              <div className="rounded-xl overflow-hidden border border-white/[0.06]">
                <table className="w-full">
                  <thead>
                    <tr className="bg-white/[0.04] border-b border-white/[0.06]">
                      <th className="text-left text-white/50 text-xs font-medium px-4 py-3">Competency</th>
                      <th className="text-center text-white/50 text-xs font-medium px-4 py-3">Score</th>
                      <th className="text-right text-white/50 text-xs font-medium px-4 py-3">Rating</th>
                    </tr>
                  </thead>
                  <tbody>
                    {categories.map((cat, i) => (
                      <tr key={cat.label} className="border-b border-white/[0.04] last:border-0">
                        <td className="px-4 py-3">
                          <span className="text-white/80 text-sm">{cat.label}</span>
                        </td>
                        <td className="px-4 py-3 text-center">
                          <div className="flex items-center justify-center gap-3">
                            <div className="flex-1 max-w-[120px] h-1.5 bg-white/[0.06] rounded-full overflow-hidden">
                              <div
                                className="h-full rounded-full transition-all"
                                style={{
                                  width: `${cat.score}%`,
                                  background: `linear-gradient(90deg, ${getScoreColor(cat.score)}, ${getScoreColor(cat.score)}88)`,
                                }}
                              />
                            </div>
                            <ScoreBadge score={cat.score} />
                          </div>
                        </td>
                        <td className="px-4 py-3 text-right">
                          <span className="text-white/50 text-xs">{getScoreLabel(cat.score)}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Category Feedback */}
            <div>
              <h2 className="font-heading text-sm font-semibold text-white/50 uppercase tracking-wider mb-4">Detailed Category Feedback</h2>
              <div className="space-y-3">
                {categories.map((cat) => (
                  <div key={cat.label} className="glass rounded-xl px-5 py-4 border border-white/[0.06]">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-white font-medium text-sm">{cat.label}</span>
                      <ScoreBadge score={cat.score} />
                    </div>
                    <p className="text-white/50 text-sm leading-relaxed">{cat.feedback}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Overall Assessment */}
            <div>
              <h2 className="font-heading text-sm font-semibold text-white/50 uppercase tracking-wider mb-4">Overall Assessment</h2>
              <div className="glass rounded-xl px-6 py-5 border border-white/[0.06]">
                <p className="text-white/70 text-sm leading-relaxed mb-4">{evaluation.overallFeedback}</p>
                <div className="border-t border-white/[0.06] pt-4">
                  <p className="text-white/40 text-xs mb-1">Hiring Recommendation</p>
                  <p className="text-white/70 text-sm">{evaluation.hiringReadinessExplanation}</p>
                </div>
              </div>
            </div>

            {/* Strengths + Weaknesses */}
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h2 className="font-heading text-sm font-semibold text-white/50 uppercase tracking-wider mb-4">Key Strengths</h2>
                <ul className="space-y-2.5">
                  {evaluation.strengths.map((s, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <CheckCircle2 size={14} className="text-emerald-400 mt-1 flex-shrink-0" />
                      <span className="text-white/65 text-sm leading-relaxed">{s}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h2 className="font-heading text-sm font-semibold text-white/50 uppercase tracking-wider mb-4">Areas for Improvement</h2>
                <ul className="space-y-2.5">
                  {evaluation.weaknesses.map((w, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <AlertCircle size={14} className="text-amber-400 mt-1 flex-shrink-0" />
                      <span className="text-white/65 text-sm leading-relaxed">{w}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Recommendations */}
            <div>
              <h2 className="font-heading text-sm font-semibold text-white/50 uppercase tracking-wider mb-4">Recommendations</h2>
              <div className="grid md:grid-cols-2 gap-3">
                {evaluation.recommendations.map((rec, i) => (
                  <div key={i} className="glass rounded-xl px-4 py-3 border border-white/[0.06] flex items-start gap-2.5">
                    <div className="w-5 h-5 rounded-md bg-purple-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-purple-400 text-[10px] font-bold">{i + 1}</span>
                    </div>
                    <span className="text-white/65 text-sm leading-relaxed">{rec}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Q&A Breakdown */}
            {evaluation.detailedFeedback.length > 0 && (
              <div>
                <h2 className="font-heading text-sm font-semibold text-white/50 uppercase tracking-wider mb-4">
                  Question-by-Question Analysis
                </h2>
                <div className="space-y-3">
                  {evaluation.detailedFeedback.map((item, i) => (
                    <div key={i} className="glass rounded-xl border border-white/[0.06] overflow-hidden">
                      <button
                        className="w-full flex items-center justify-between px-5 py-4 text-left"
                        onClick={() => setExpandedQ(expandedQ === i ? null : i)}
                      >
                        <div className="flex items-center gap-3 flex-1 min-w-0">
                          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-purple-500/20 to-blue-500/20 flex items-center justify-center flex-shrink-0">
                            <span className="text-purple-400 text-xs font-bold">Q{i + 1}</span>
                          </div>
                          <p className="text-white/70 text-sm truncate">{item.question}</p>
                        </div>
                        <div className="flex items-center gap-3 ml-4 flex-shrink-0">
                          <ScoreBadge score={item.score} />
                          {expandedQ === i ? (
                            <ChevronUp size={14} className="text-white/30" />
                          ) : (
                            <ChevronDown size={14} className="text-white/30" />
                          )}
                        </div>
                      </button>

                      {expandedQ === i && (
                        <div className="px-5 pb-4 border-t border-white/[0.06] pt-4 space-y-3">
                          <div>
                            <p className="text-white/30 text-xs font-medium mb-1.5">YOUR ANSWER</p>
                            <p className="text-white/60 text-sm leading-relaxed bg-white/[0.03] rounded-lg px-3 py-2.5">{item.answer}</p>
                          </div>
                          <div>
                            <p className="text-white/30 text-xs font-medium mb-1.5">AI FEEDBACK</p>
                            <p className="text-white/60 text-sm leading-relaxed">{item.feedback}</p>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Footer */}
            <div className="border-t border-white/[0.06] pt-6 flex items-center justify-between text-white/25 text-xs">
              <span>Generated by InterviewAI Pro · {completedAt}</span>
              <span>Confidential Interview Report</span>
            </div>
          </div>
        </motion.div>

        {/* Bottom CTA */}
        <div className="no-print mt-8 flex items-center justify-center gap-4">
          <Link href="/setup" className="inline-flex items-center gap-2 btn-primary text-white font-semibold px-6 py-3 rounded-xl text-sm">
            <Award size={16} />
            Start New Interview
          </Link>
          <Link href="/results" className="inline-flex items-center gap-2 btn-secondary text-white/70 font-medium px-6 py-3 rounded-xl text-sm">
            <ArrowLeft size={15} />
            Back to Analytics
          </Link>
        </div>
      </div>
    </div>
  );
}
