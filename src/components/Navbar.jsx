import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { NAV_LINKS } from '../lib/constants';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('hero');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      const sections = document.querySelectorAll('section[id]');
      let currentId = 'hero';
      
      // A point somewhat down from the top of the screen where our focus is
      const focusPoint = window.innerHeight / 3;

      sections.forEach((section) => {
        const rect = section.getBoundingClientRect();
        
        // If the top of the section is above our focus point, it becomes the active candidate.
        // Since querySelectorAll returns them in DOM order, the deepest section
        // that has scrolled past the focus point will win.
        if (rect.top <= focusPoint) {
          currentId = section.id;
        }
      });

      // Handle the absolute bottom of the page
      if ((window.innerHeight + Math.round(window.scrollY)) >= document.body.offsetHeight - 50) {
         const lastSection = sections[sections.length - 1];
         if (lastSection) currentId = lastSection.id;
      }

      if (currentId) {
        setActive(currentId);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const scrollTo = (href) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <motion.nav
        initial={{ y: -120, opacity: 0, scaleX: 0.4, scaleY: 0.7 }}
        animate={{ y: 0, opacity: 1, scaleX: 1, scaleY: 1 }}
        transition={{
          duration: 0.9,
          ease: [0.16, 1, 0.3, 1],
          scaleX: { duration: 0.7, delay: 0.15, ease: [0.34, 1.56, 0.64, 1] },
          scaleY: { duration: 0.5, delay: 0.15, ease: [0.34, 1.56, 0.64, 1] },
        }}
        style={{
          maxWidth: '960px',
          width: 'calc(100vw - 2rem)',
          padding: '8px 10px 8px 14px',
          transformOrigin: 'top center',
        }}
        className="fixed top-4 left-1/2 -translate-x-1/2 z-[100] transition-shadow duration-500 glass rounded-full shadow-2xl shadow-black/60 border border-white/10 overflow-hidden"
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.45 }}
          className="flex items-center justify-between gap-2 xl:gap-4 min-w-0"
        >
          {/* Logo — styled KS glyph mark */}
          <motion.button
            onClick={() => scrollTo('#hero')}
            className="flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center text-sm font-black text-white"
            style={{
              background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
              boxShadow: '0 0 16px rgba(99,102,241,0.5)',
            }}
            whileHover={{ scale: 1.1, boxShadow: '0 0 24px rgba(99,102,241,0.7)' }}
            whileTap={{ scale: 0.95 }}
            aria-label="Home"
          >
            KS
          </motion.button>

          {/* Desktop Links */}
          <ul className="hidden xl:flex items-center gap-1 min-w-0 overflow-hidden">
            {NAV_LINKS.map(({ href, label }) => {
              const id = href.replace('#', '');
              const isActive = active === id;
              return (
                <li key={href} className="flex-shrink-0">
                  <motion.button
                    onClick={() => scrollTo(href)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`relative px-2.5 py-2 text-sm font-medium rounded-full whitespace-nowrap transition-colors duration-200 ${
                      isActive ? 'text-white' : 'text-slate-400 hover:text-white'
                    }`}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 rounded-full bg-white/10 border border-white/15"
                        transition={{ type: 'spring', stiffness: 400, damping: 35 }}
                      />
                    )}
                    <span className="relative z-10">{label}</span>
                  </motion.button>
                </li>
              );
            })}
          </ul>

          {/* CTA + Mobile Toggle */}
          <div className="flex items-center gap-2 flex-shrink-0">
            <motion.button
              onClick={() => scrollTo('#contact')}
              aria-label="Hire Me — go to contact section"
              className="hidden xl:flex flex-shrink-0 whitespace-nowrap items-center gap-1.5 px-4 lg:px-5 py-2.5 rounded-full text-sm font-semibold text-white"
              style={{
                background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
                boxShadow: '0 0 20px rgba(99,102,241,0.35)',
              }}
              whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(99,102,241,0.55)' }}
              whileTap={{ scale: 0.95 }}
            >
              Hire Me <ArrowUpRight size={14} strokeWidth={2.5} />
            </motion.button>

            <motion.button
              className="xl:hidden flex-shrink-0 p-2 rounded-full glass text-white"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              whileTap={{ scale: 0.9 }}
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </motion.button>
          </div>
        </motion.div>
      </motion.nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed top-20 left-4 right-4 z-[99] glass rounded-2xl p-6 border border-white/10 xl:hidden"
          >
            <ul className="flex flex-col gap-2">
              {NAV_LINKS.map(({ href, label }, i) => (
                <motion.li
                  key={href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <button
                    onClick={() => scrollTo(href)}
                    className="w-full text-left px-4 py-3 rounded-xl text-slate-300 hover:text-white hover:bg-white/5 transition-colors text-base font-medium"
                  >
                    {label}
                  </button>
                </motion.li>
              ))}
              <motion.li
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: NAV_LINKS.length * 0.05 }}
              >
                <button
                  onClick={() => scrollTo('#contact')}
                  className="w-full mt-2 py-3 rounded-xl text-white font-semibold flex items-center justify-center gap-1.5"
                  style={{ background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)' }}
                >
                  Hire Me <ArrowUpRight size={14} strokeWidth={2.5} />
                </button>
              </motion.li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Scroll Progress */}
      <ScrollProgress />
    </>
  );
}

function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const total = document.body.scrollHeight - window.innerHeight;
      setProgress(total > 0 ? window.scrollY / total : 0);
    };
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div
      className="scroll-progress"
      style={{ transform: `scaleX(${progress})` }}
    />
  );
}