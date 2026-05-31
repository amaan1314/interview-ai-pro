'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Brain, Menu, X, Zap } from 'lucide-react';
import Link from 'next/link';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[#020B18]/80 backdrop-blur-xl border-b border-white/[0.06] shadow-2xl'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-blue-600 flex items-center justify-center shadow-lg shadow-purple-500/30 group-hover:shadow-purple-500/50 transition-all duration-300">
              <Brain className="w-4.5 h-4.5 text-white" size={18} />
            </div>
            <span className="font-heading font-bold text-white text-lg tracking-tight">
              Interview<span className="gradient-text-purple">AI</span> Pro
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {['Features', 'How It Works', 'Pricing', 'FAQ'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase().replace(' ', '-')}`}
                className="text-sm font-medium text-white/60 hover:text-white transition-colors duration-200 hover:text-purple-300"
              >
                {item}
              </a>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              href="/setup"
              className="flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white/80 hover:text-white transition-colors"
            >
              Sign In
            </Link>
            <Link
              href="/setup"
              className="flex items-center gap-2 btn-primary text-white text-sm font-semibold px-5 py-2.5 rounded-xl"
            >
              <Zap size={14} />
              Start Free
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden text-white/70 hover:text-white transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden glass border-t border-white/[0.06] pb-4"
          >
            {['Features', 'How It Works', 'Pricing', 'FAQ'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase().replace(' ', '-')}`}
                className="block px-4 py-3 text-sm text-white/70 hover:text-white hover:bg-white/[0.04] transition-all"
                onClick={() => setMobileOpen(false)}
              >
                {item}
              </a>
            ))}
            <div className="px-4 pt-2">
              <Link
                href="/setup"
                className="block w-full btn-primary text-white text-sm font-semibold px-5 py-3 rounded-xl text-center"
              >
                Start Free Interview
              </Link>
            </div>
          </motion.div>
        )}
      </div>
    </motion.nav>
  );
}
