'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Brain, X, ChevronRight, Loader2, User, Briefcase, Code, BarChart } from 'lucide-react';
import Link from 'next/link';
import { toast } from 'sonner';
import { CandidateSetup, TargetRole, ExperienceLevel } from '@/lib/types';

const ROLES: TargetRole[] = [
  'Data Scientist',
  'Data Analyst',
  'Software Engineer',
  'Machine Learning Engineer',
  'Product Analyst',
];

const EXPERIENCE_LEVELS: ExperienceLevel[] = [
  'Junior',
  'Mid-Level',
  'Senior',
  'Lead',
  'Principal',
];

const SKILL_SUGGESTIONS: Record<TargetRole, string[]> = {
  'Data Scientist': ['Python', 'Machine Learning', 'SQL', 'TensorFlow', 'Statistics', 'R', 'Pandas', 'Scikit-learn', 'Deep Learning', 'NLP'],
  'Data Analyst': ['SQL', 'Python', 'Tableau', 'Excel', 'Power BI', 'Statistics', 'R', 'Data Visualization', 'ETL', 'A/B Testing'],
  'Software Engineer': ['JavaScript', 'TypeScript', 'React', 'Node.js', 'Python', 'Java', 'System Design', 'AWS', 'Docker', 'Kubernetes'],
  'Machine Learning Engineer': ['Python', 'TensorFlow', 'PyTorch', 'MLOps', 'Docker', 'Kubernetes', 'AWS', 'Model Deployment', 'Spark', 'Airflow'],
  'Product Analyst': ['SQL', 'Python', 'A/B Testing', 'Data Visualization', 'Product Metrics', 'Tableau', 'Excel', 'User Research', 'Funnel Analysis', 'Mixpanel'],
};

export default function SetupPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [skillInput, setSkillInput] = useState('');
  const [form, setForm] = useState<CandidateSetup>({
    fullName: '',
    targetRole: 'Software Engineer',
    skills: [],
    experienceLevel: 'Mid-Level',
  });

  const addSkill = (skill: string) => {
    const trimmed = skill.trim();
    if (trimmed && !form.skills.includes(trimmed) && form.skills.length < 10) {
      setForm(f => ({ ...f, skills: [...f.skills, trimmed] }));
    }
    setSkillInput('');
  };

  const removeSkill = (skill: string) => {
    setForm(f => ({ ...f, skills: f.skills.filter(s => s !== skill) }));
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      addSkill(skillInput);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.fullName.trim()) {
      toast.error('Please enter your full name');
      return;
    }
    if (form.skills.length === 0) {
      toast.error('Please add at least one skill');
      return;
    }

    setLoading(true);
    try {
      // Store candidate setup
      sessionStorage.setItem('candidateSetup', JSON.stringify(form));
      toast.success('Setup complete! Starting your interview...');
      await new Promise(r => setTimeout(r, 800));
      router.push('/interview');
    } catch {
      toast.error('Something went wrong. Please try again.');
      setLoading(false);
    }
  };

  const suggestions = SKILL_SUGGESTIONS[form.targetRole] || [];

  return (
    <div className="min-h-screen relative animated-bg flex items-center justify-center p-4">
      {/* Background orbs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-20"
          style={{ background: 'radial-gradient(circle, #8B5CF6, transparent 70%)' }} />
        <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full opacity-15"
          style={{ background: 'radial-gradient(circle, #3B82F6, transparent 70%)' }} />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="w-full max-w-xl"
      >
        {/* Header */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2.5 mb-8 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-blue-600 flex items-center justify-center shadow-lg shadow-purple-500/30">
              <Brain size={20} className="text-white" />
            </div>
            <span className="font-heading font-bold text-white text-xl">
              Interview<span className="gradient-text-purple">AI</span> Pro
            </span>
          </Link>
          <h1 className="font-heading text-3xl font-bold text-white mb-3">Set Up Your Interview</h1>
          <p className="text-white/50 text-base">Tell us about yourself to get tailored interview questions.</p>
        </div>

        {/* Form Card */}
        <div className="glass-card rounded-2xl p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Full Name */}
            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-white/70 mb-2">
                <User size={15} />
                Full Name
              </label>
              <input
                type="text"
                value={form.fullName}
                onChange={e => setForm(f => ({ ...f, fullName: e.target.value }))}
                placeholder="e.g., Alex Johnson"
                className="premium-input w-full px-4 py-3 rounded-xl text-white placeholder-white/25 text-sm focus:ring-0"
                required
              />
            </div>

            {/* Target Role */}
            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-white/70 mb-2">
                <Briefcase size={15} />
                Target Role
              </label>
              <div className="grid grid-cols-1 gap-2">
                {ROLES.map(role => (
                  <button
                    key={role}
                    type="button"
                    onClick={() => setForm(f => ({ ...f, targetRole: role, skills: [] }))}
                    className={`px-4 py-3 rounded-xl text-sm font-medium text-left transition-all duration-200 ${
                      form.targetRole === role
                        ? 'bg-gradient-to-r from-purple-600/30 to-blue-600/20 border border-purple-500/40 text-white'
                        : 'premium-input text-white/60 hover:text-white/80'
                    }`}
                  >
                    {role}
                  </button>
                ))}
              </div>
            </div>

            {/* Experience Level */}
            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-white/70 mb-2">
                <BarChart size={15} />
                Experience Level
              </label>
              <div className="flex gap-2 flex-wrap">
                {EXPERIENCE_LEVELS.map(level => (
                  <button
                    key={level}
                    type="button"
                    onClick={() => setForm(f => ({ ...f, experienceLevel: level }))}
                    className={`px-4 py-2 rounded-xl text-xs font-medium transition-all duration-200 ${
                      form.experienceLevel === level
                        ? 'bg-gradient-to-r from-purple-600/40 to-blue-600/30 border border-purple-500/50 text-white'
                        : 'glass border border-white/10 text-white/50 hover:text-white/80 hover:border-white/20'
                    }`}
                  >
                    {level}
                  </button>
                ))}
              </div>
            </div>

            {/* Skills */}
            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-white/70 mb-2">
                <Code size={15} />
                Skills
                <span className="text-white/30 text-xs">({form.skills.length}/10)</span>
              </label>

              {/* Skill tags */}
              {form.skills.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-3">
                  <AnimatePresence>
                    {form.skills.map(skill => (
                      <motion.div
                        key={skill}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        className="flex items-center gap-1.5 bg-gradient-to-r from-purple-600/30 to-blue-600/20 border border-purple-500/30 rounded-lg px-3 py-1.5"
                      >
                        <span className="text-white text-xs font-medium">{skill}</span>
                        <button
                          type="button"
                          onClick={() => removeSkill(skill)}
                          className="text-white/40 hover:text-white/80 transition-colors"
                        >
                          <X size={12} />
                        </button>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              )}

              {/* Input */}
              <input
                type="text"
                value={skillInput}
                onChange={e => setSkillInput(e.target.value)}
                onKeyDown={handleKeyDown}
                onBlur={() => skillInput && addSkill(skillInput)}
                placeholder="Type a skill and press Enter..."
                className="premium-input w-full px-4 py-3 rounded-xl text-white placeholder-white/25 text-sm"
                disabled={form.skills.length >= 10}
              />

              {/* Quick-add suggestions */}
              <div className="mt-3">
                <p className="text-white/30 text-xs mb-2">Quick add:</p>
                <div className="flex flex-wrap gap-2">
                  {suggestions.filter(s => !form.skills.includes(s)).slice(0, 6).map(s => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => addSkill(s)}
                      className="px-3 py-1 glass border border-white/[0.08] rounded-lg text-white/40 hover:text-white/70 hover:border-white/20 text-xs transition-all"
                    >
                      + {s}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Submit */}
            <motion.button
              type="submit"
              disabled={loading}
              whileHover={{ scale: loading ? 1 : 1.01 }}
              whileTap={{ scale: loading ? 1 : 0.99 }}
              className="w-full btn-primary text-white font-semibold py-4 rounded-xl flex items-center justify-center gap-3 text-base"
            >
              {loading ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  Preparing your interview...
                </>
              ) : (
                <>
                  Begin Interview
                  <ChevronRight size={18} />
                </>
              )}
            </motion.button>
          </form>
        </div>

        {/* Back link */}
        <div className="text-center mt-6">
          <Link href="/" className="text-white/30 hover:text-white/60 text-sm transition-colors">
            ← Back to home
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
