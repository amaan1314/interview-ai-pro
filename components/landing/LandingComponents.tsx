'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import {
  ArrowRight, Zap, BarChart3, Brain, Star, CheckCircle,
  TrendingUp, Shield, Clock, Award
} from 'lucide-react';

// ===== Animated Background =====
function AnimatedBackground() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none">
      {/* Main gradient */}
      <div className="absolute inset-0 animated-bg" />

      {/* Floating orbs */}
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full"
        style={{ background: 'radial-gradient(circle, rgba(139,92,246,0.2) 0%, transparent 70%)' }}
      />
      <motion.div
        animate={{ scale: [1.2, 1, 1.2], opacity: [0.2, 0.4, 0.2] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        className="absolute -bottom-40 -left-40 w-[500px] h-[500px] rounded-full"
        style={{ background: 'radial-gradient(circle, rgba(59,130,246,0.2) 0%, transparent 70%)' }}
      />
      <motion.div
        animate={{ scale: [1, 1.3, 1], opacity: [0.15, 0.3, 0.15] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut', delay: 4 }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full"
        style={{ background: 'radial-gradient(circle, rgba(139,92,246,0.08) 0%, transparent 70%)' }}
      />

      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />
    </div>
  );
}

// ===== Dashboard Preview Card =====
function DashboardPreview() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.8, delay: 0.4, ease: 'easeOut' }}
      className="relative"
    >
      <div className="glass-card rounded-2xl p-6 shadow-2xl shadow-black/50 max-w-lg mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-5">
          <div>
            <p className="text-xs text-white/50 font-medium">Interview Results</p>
            <p className="text-white font-semibold text-sm mt-0.5">Software Engineer</p>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs text-emerald-400 font-medium">Complete</span>
          </div>
        </div>

        {/* Score */}
        <div className="flex items-center gap-4 mb-5">
          <div className="relative w-20 h-20">
            <svg className="w-20 h-20 -rotate-90" viewBox="0 0 80 80">
              <circle cx="40" cy="40" r="34" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="6" />
              <motion.circle
                cx="40" cy="40" r="34" fill="none"
                stroke="url(#scoreGradient)" strokeWidth="6"
                strokeLinecap="round"
                strokeDasharray={`${2 * Math.PI * 34}`}
                initial={{ strokeDashoffset: 2 * Math.PI * 34 }}
                animate={{ strokeDashoffset: 2 * Math.PI * 34 * (1 - 0.82) }}
                transition={{ duration: 1.5, delay: 0.8, ease: 'easeOut' }}
              />
              <defs>
                <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#8B5CF6" />
                  <stop offset="100%" stopColor="#3B82F6" />
                </linearGradient>
              </defs>
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-xl font-bold text-white">82</span>
            </div>
          </div>
          <div>
            <p className="text-2xl font-bold gradient-text">Excellent</p>
            <p className="text-white/50 text-xs mt-1">Overall Performance</p>
            <div className="flex items-center gap-1 mt-2">
              <CheckCircle size={12} className="text-emerald-400" />
              <span className="text-emerald-400 text-xs font-medium">Strong Hire</span>
            </div>
          </div>
        </div>

        {/* Category bars */}
        <div className="space-y-3">
          {[
            { label: 'Technical', value: 85, color: 'from-purple-500 to-blue-500' },
            { label: 'Communication', value: 90, color: 'from-blue-500 to-cyan-500' },
            { label: 'Problem Solving', value: 78, color: 'from-violet-500 to-purple-500' },
          ].map((item, i) => (
            <div key={item.label}>
              <div className="flex justify-between text-xs mb-1.5">
                <span className="text-white/60">{item.label}</span>
                <span className="text-white font-medium">{item.value}%</span>
              </div>
              <div className="h-1.5 bg-white/[0.06] rounded-full overflow-hidden">
                <motion.div
                  className={`h-full bg-gradient-to-r ${item.color} rounded-full`}
                  initial={{ width: 0 }}
                  animate={{ width: `${item.value}%` }}
                  transition={{ duration: 1, delay: 0.6 + i * 0.15, ease: 'easeOut' }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Floating badges */}
      <motion.div
        animate={{ y: [-4, 4, -4] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-4 -right-4 glass-card rounded-xl px-3 py-2 flex items-center gap-2 shadow-lg"
      >
        <Zap size={14} className="text-yellow-400" />
        <span className="text-white text-xs font-semibold">AI Powered</span>
      </motion.div>

      <motion.div
        animate={{ y: [4, -4, 4] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        className="absolute -bottom-4 -left-4 glass-card rounded-xl px-3 py-2 flex items-center gap-2 shadow-lg"
      >
        <TrendingUp size={14} className="text-emerald-400" />
        <span className="text-white text-xs font-semibold">+24% Score</span>
      </motion.div>
    </motion.div>
  );
}

// ===== Hero Section =====
export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-16">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Copy */}
          <div>
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 glass border border-purple-500/20 rounded-full px-4 py-2 mb-8"
            >
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-sm text-white/70 font-medium">Trusted by 50,000+ job seekers</span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="font-heading text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-[1.05] tracking-tight mb-6"
            >
              Ace Your Next
              <br />
              <span className="gradient-text">Interview</span>
              <br />
              with AI
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-lg text-white/55 max-w-lg leading-relaxed mb-10"
            >
              Practice realistic interviews, receive instant feedback, and improve your confidence with an AI-powered interview coach. Land your dream job.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="flex flex-wrap gap-4 mb-12"
            >
              <Link
                href="/setup"
                className="inline-flex items-center gap-2.5 btn-primary text-white font-semibold px-7 py-3.5 rounded-xl text-base"
              >
                <Zap size={18} />
                Start Free Interview
                <ArrowRight size={16} />
              </Link>
              <button className="inline-flex items-center gap-2 btn-secondary text-white/80 font-semibold px-7 py-3.5 rounded-xl text-base">
                <BarChart3 size={18} />
                View Demo
              </button>
            </motion.div>

            {/* Social proof */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="flex items-center gap-6"
            >
              <div className="flex -space-x-2">
                {['#8B5CF6', '#3B82F6', '#10B981', '#F59E0B', '#EF4444'].map((color, i) => (
                  <div
                    key={i}
                    className="w-8 h-8 rounded-full border-2 border-[#020B18] flex items-center justify-center text-white text-xs font-bold"
                    style={{ backgroundColor: color }}
                  >
                    {['A', 'B', 'C', 'D', 'E'][i]}
                  </div>
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={14} className="text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <p className="text-xs text-white/50 mt-0.5">4.9/5 from 12,000+ reviews</p>
              </div>
            </motion.div>
          </div>

          {/* Right: Dashboard Preview */}
          <div className="hidden lg:block">
            <DashboardPreview />
          </div>
        </div>
      </div>
    </section>
  );
}

// ===== Features Section =====
const features = [
  {
    icon: Brain,
    title: 'AI Interview Simulation',
    description: 'Experience realistic, role-specific interviews powered by Gemini AI. Get questions tailored to your experience level and target position.',
    color: 'from-purple-500 to-violet-600',
    glow: 'rgba(139,92,246,0.3)',
  },
  {
    icon: Zap,
    title: 'Real-Time Feedback',
    description: 'Receive instant, detailed AI analysis of every answer — covering technical accuracy, clarity, confidence, and communication quality.',
    color: 'from-blue-500 to-cyan-600',
    glow: 'rgba(59,130,246,0.3)',
  },
  {
    icon: BarChart3,
    title: 'Performance Analytics',
    description: 'Visualize your performance across 5 key competencies with interactive charts, radar graphs, and detailed score breakdowns.',
    color: 'from-emerald-500 to-teal-600',
    glow: 'rgba(16,185,129,0.3)',
  },
  {
    icon: TrendingUp,
    title: 'Personalized Improvement Plans',
    description: 'Get AI-curated learning paths, specific skill recommendations, and targeted practice exercises based on your performance gaps.',
    color: 'from-orange-500 to-amber-600',
    glow: 'rgba(249,115,22,0.3)',
  },
  {
    icon: Award,
    title: 'Interview Readiness Score',
    description: 'Get a clear Hiring Readiness Assessment — Strong Yes to Strong No — so you always know exactly where you stand before the real interview.',
    color: 'from-pink-500 to-rose-600',
    glow: 'rgba(236,72,153,0.3)',
  },
];

export function Features() {
  return (
    <section id="features" className="relative py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center gap-2 glass border border-purple-500/20 rounded-full px-4 py-2 mb-6">
            <Shield size={14} className="text-purple-400" />
            <span className="text-sm text-white/60 font-medium">Enterprise-Grade Features</span>
          </div>
          <h2 className="font-heading text-4xl sm:text-5xl font-bold text-white mb-5">
            Everything you need to
            <br />
            <span className="gradient-text">land your dream job</span>
          </h2>
          <p className="text-white/50 text-lg max-w-2xl mx-auto">
            From realistic AI simulations to detailed analytics and personalized coaching — InterviewAI Pro is your complete interview preparation platform.
          </p>
        </motion.div>

        {/* Feature cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              className="glass-card rounded-2xl p-7 card-hover group cursor-pointer"
            >
              {/* Icon */}
              <div
                className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}
                style={{ boxShadow: `0 8px 24px ${feature.glow}` }}
              >
                <feature.icon size={22} className="text-white" />
              </div>

              <h3 className="font-heading text-lg font-semibold text-white mb-3">
                {feature.title}
              </h3>
              <p className="text-white/50 text-sm leading-relaxed">
                {feature.description}
              </p>

              {/* Hover glow */}
              <div
                className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                style={{ background: `radial-gradient(circle at 50% 0%, ${feature.glow}, transparent 70%)` }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ===== How It Works =====
const steps = [
  {
    step: '01',
    title: 'Set Up Your Interview',
    description: 'Enter your name, target role, key skills, and experience level. Our AI tailors everything to your specific profile.',
    icon: Brain,
    color: 'from-purple-500 to-violet-600',
  },
  {
    step: '02',
    title: 'Complete the AI Interview',
    description: 'Answer 5 challenging, role-specific questions in a premium chat interface. The AI adapts in real-time to your level.',
    icon: Zap,
    color: 'from-blue-500 to-cyan-600',
  },
  {
    step: '03',
    title: 'Get Detailed Analytics',
    description: 'Receive instant AI evaluation with scores, charts, strengths, weaknesses, and a personalized improvement roadmap.',
    icon: BarChart3,
    color: 'from-emerald-500 to-teal-600',
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="relative py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center gap-2 glass border border-blue-500/20 rounded-full px-4 py-2 mb-6">
            <Clock size={14} className="text-blue-400" />
            <span className="text-sm text-white/60 font-medium">Ready in minutes</span>
          </div>
          <h2 className="font-heading text-4xl sm:text-5xl font-bold text-white mb-5">
            Three steps to
            <br />
            <span className="gradient-text-blue">interview excellence</span>
          </h2>
          <p className="text-white/50 text-lg max-w-xl mx-auto">
            From setup to actionable insights in under 15 minutes. No setup required, no credit card needed.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 relative">
          {/* Connector line */}
          <div className="hidden md:block absolute top-16 left-1/3 right-1/3 h-px bg-gradient-to-r from-purple-500/30 via-blue-500/30 to-emerald-500/30" />

          {steps.map((step, i) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="text-center"
            >
              <div className="relative inline-flex mb-8">
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center shadow-2xl`}>
                  <step.icon size={28} className="text-white" />
                </div>
                <div className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-[#020B18] border-2 border-white/10 flex items-center justify-center">
                  <span className="text-white/50 text-xs font-bold">{step.step}</span>
                </div>
              </div>

              <h3 className="font-heading text-xl font-semibold text-white mb-3">{step.title}</h3>
              <p className="text-white/50 text-sm leading-relaxed max-w-xs mx-auto">{step.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center mt-16"
        >
          <Link
            href="/setup"
            className="inline-flex items-center gap-2.5 btn-primary text-white font-semibold px-8 py-4 rounded-xl text-base"
          >
            <Zap size={18} />
            Begin Your Interview Now
            <ArrowRight size={16} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

// ===== Testimonials =====
const testimonials = [
  {
    name: 'Priya Sharma',
    role: 'Data Scientist at Google',
    avatar: 'PS',
    color: '#8B5CF6',
    quote: 'InterviewAI Pro is the best investment I made in my career. The AI feedback was incredibly detailed — I went from failing interviews to getting an offer at Google in 3 weeks.',
    stars: 5,
  },
  {
    name: 'Marcus Johnson',
    role: 'Software Engineer at Meta',
    avatar: 'MJ',
    color: '#3B82F6',
    quote: 'The questions were exactly like my actual Meta interview. The analytics dashboard showed me precisely where I needed to improve. Landed the job after just 5 practice sessions.',
    stars: 5,
  },
  {
    name: 'Aisha Patel',
    role: 'ML Engineer at OpenAI',
    avatar: 'AP',
    color: '#10B981',
    quote: 'I was nervous about technical interviews but InterviewAI Pro built my confidence with realistic practice. The personalized improvement plan was a game-changer.',
    stars: 5,
  },
  {
    name: 'Jordan Lee',
    role: 'Product Analyst at Stripe',
    avatar: 'JL',
    color: '#F59E0B',
    quote: 'The hiring readiness assessment was spot-on. It told me I was a "Maybe" and showed exactly what to improve. Two weeks later, I was a "Strong Yes" and got the Stripe offer.',
    stars: 5,
  },
  {
    name: 'Sarah Chen',
    role: 'Data Analyst at Airbnb',
    avatar: 'SC',
    color: '#EF4444',
    quote: 'The best interview prep tool I\'ve ever used. Clean UI, smart questions, and the feedback is genuinely helpful unlike generic template responses I\'ve seen elsewhere.',
    stars: 5,
  },
];

export function Testimonials() {
  return (
    <section className="relative py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-heading text-4xl sm:text-5xl font-bold text-white mb-5">
            Loved by{' '}
            <span className="gradient-text">50,000+ candidates</span>
          </h2>
          <p className="text-white/50 text-lg">From students to senior engineers — everyone gets results.</p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.slice(0, 3).map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12 }}
              className="glass-card rounded-2xl p-6 card-hover"
            >
              <div className="flex items-center gap-1 mb-4">
                {[...Array(t.stars)].map((_, j) => (
                  <Star key={j} size={14} className="text-yellow-400 fill-yellow-400" />
                ))}
              </div>
              <p className="text-white/70 text-sm leading-relaxed mb-5">"{t.quote}"</p>
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm"
                  style={{ backgroundColor: t.color }}
                >
                  {t.avatar}
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">{t.name}</p>
                  <p className="text-white/40 text-xs">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ===== FAQ =====
const faqs = [
  {
    q: 'Is InterviewAI Pro free to use?',
    a: 'Yes! You can start practicing immediately with no credit card required. Our free tier includes full interview simulations with AI-generated questions and detailed feedback.',
  },
  {
    q: 'Which roles does InterviewAI Pro support?',
    a: 'We support Data Scientist, Data Analyst, Software Engineer, Machine Learning Engineer, and Product Analyst. More roles are added regularly based on user demand.',
  },
  {
    q: 'How realistic are the interview questions?',
    a: 'Questions are generated by Google Gemini AI based on your specific role, skills, and experience level. They mirror real interview questions asked at FAANG and top-tier companies.',
  },
  {
    q: 'How does the scoring work?',
    a: 'Our AI evaluates your answers across 5 dimensions: Technical Knowledge, Communication, Confidence, Problem Solving, and Domain Knowledge. Each is scored 0-100 with detailed justification.',
  },
  {
    q: 'Can I retake interviews?',
    a: 'Absolutely! We encourage repeated practice. Each session generates fresh, unique questions and tracks your improvement over time.',
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="relative py-32">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-heading text-4xl sm:text-5xl font-bold text-white mb-5">
            Frequently asked
            <br />
            <span className="gradient-text">questions</span>
          </h2>
        </motion.div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
            >
              <button
                className="w-full glass-card rounded-xl px-6 py-4 text-left hover:border-purple-500/20 transition-all duration-200"
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="text-white font-medium text-sm">{faq.q}</span>
                  <div className={`w-6 h-6 rounded-full border border-white/10 flex items-center justify-center flex-shrink-0 transition-transform duration-200 ${openIndex === i ? 'rotate-45' : ''}`}>
                    <span className="text-white/50 text-sm leading-none">+</span>
                  </div>
                </div>
                {openIndex === i && (
                  <motion.p
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="text-white/50 text-sm mt-3 leading-relaxed"
                  >
                    {faq.a}
                  </motion.p>
                )}
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ===== Footer =====
export function Footer() {
  return (
    <footer className="relative border-t border-white/[0.06] py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-10 mb-12">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-blue-600 flex items-center justify-center">
                <Brain size={16} className="text-white" />
              </div>
              <span className="font-heading font-bold text-white text-lg">
                Interview<span className="gradient-text-purple">AI</span> Pro
              </span>
            </div>
            <p className="text-white/40 text-sm leading-relaxed max-w-xs">
              The world's most advanced AI interview preparation platform. Trusted by 50,000+ candidates worldwide.
            </p>
          </div>
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Product</h4>
            <ul className="space-y-3">
              {['Features', 'How It Works', 'Pricing', 'FAQ'].map((l) => (
                <li key={l}>
                  <a href="#" className="text-white/40 hover:text-white/70 text-sm transition-colors">{l}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Company</h4>
            <ul className="space-y-3">
              {['About', 'Blog', 'Careers', 'Contact'].map((l) => (
                <li key={l}>
                  <a href="#" className="text-white/40 hover:text-white/70 text-sm transition-colors">{l}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/[0.06] pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-sm">© 2025 InterviewAI Pro. All rights reserved.</p>
          <div className="flex items-center gap-6">
            {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map((l) => (
              <a key={l} href="#" className="text-white/30 hover:text-white/50 text-xs transition-colors">{l}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

// ===== Landing Page Export =====
export { AnimatedBackground };
