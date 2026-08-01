import { motion } from 'framer-motion';
import { Mail, Code2, ArrowUp } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { PERSONAL } from '../lib/constants';
import HeartIcon from '../components/icons/HeartIcon';

const SOCIAL = [
  { href: PERSONAL.github, Icon: FaGithub, label: 'GitHub' },
  { href: PERSONAL.linkedin, Icon: FaLinkedin, label: 'LinkedIn' },
  { href: `mailto:${PERSONAL.email}`, Icon: Mail, label: 'Email' },
  { href: PERSONAL.leetcode, Icon: Code2, label: 'LeetCode' },
];

export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer
      className="relative py-16 border-t border-white/5"
      style={{ background: '#050508' }}
    >
      {/* Top gradient line */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-px"
        style={{
          background: 'linear-gradient(90deg, transparent, rgba(99,102,241,0.5), transparent)',
        }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Logo + tagline */}
          <div className="text-center md:text-left">
            <div className="font-display text-2xl font-black gradient-text mb-1">
              Kishor S
            </div>
            <p className="text-slate-600 text-sm">
              Backend Engineer · Oracle Certified · AI & DS @ BIT
            </p>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-3">
            {SOCIAL.map(({ href, Icon, label }) => (
              <motion.a
                key={label}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                aria-label={label}
                className="w-10 h-10 glass rounded-full flex items-center justify-center text-slate-500 hover:text-white border border-white/5 hover:border-white/15 transition-all duration-200"
                whileHover={{ scale: 1.2, boxShadow: '0 0 20px rgba(99,102,241,0.3)' }}
                whileTap={{ scale: 0.9 }}
              >
                <Icon size={16} />
              </motion.a>
            ))}
          </div>

          {/* Back to top */}
          <motion.button
            onClick={scrollTop}
            className="glass w-10 h-10 rounded-full flex items-center justify-center text-slate-500 hover:text-white border border-white/5 hover:border-white/15 transition-all"
            whileHover={{ scale: 1.1, y: -3 }}
            whileTap={{ scale: 0.9 }}
            aria-label="Back to top"
          >
            <ArrowUp size={16} />
          </motion.button>
        </div>

        {/* Bottom line */}
        <div className="mt-10 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-700 text-center sm:text-left">
          <span>
            © {new Date().getFullYear()} Kishor S. Built with React, Three.js & Framer Motion.
          </span>
          <span className="flex items-center gap-1">
            Crafted with <span className="text-red-500 mx-0.5"><HeartIcon size={12} className="inline-block fill-current" /></span> in Tamil Nadu, India
          </span>
        </div>
      </div>
    </footer>
  );
}
