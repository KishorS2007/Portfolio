import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { PERSONAL, TIMELINE } from '../lib/constants';
import UserCodeIcon from '../components/icons/UserCodeIcon';
import LocationPinIcon from '../components/icons/LocationPinIcon';
import CheckCircleIcon from '../components/icons/CheckCircleIcon';
import GlobeIcon from '../components/icons/GlobeIcon';
import MedalIcon from '../components/icons/MedalIcon';
import { useLeetCodeData } from '../hooks/useLeetCodeData';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
};

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });
  const { data } = useLeetCodeData();
  const totalSolved = data?.profile?.solvedProblem || data?.profile?.totalSolved || 600;

  const dynamicBio = PERSONAL.bio.replace(/600\+?/g, `${totalSolved}+`);
  
  const dynamicTimeline = TIMELINE.map(item => {
    if (item.title.includes('600')) {
      return {
        ...item,
        title: item.title.replace(/600\+?/g, `${totalSolved}+`),
        description: item.description.replace(/600\+?/g, `${totalSolved}+`)
      };
    }
    return item;
  });

  return (
    <section id="about" ref={ref} className="relative py-28 md:py-32 overflow-hidden">
      {/* BG decorations */}
      <div className="absolute inset-0 bg-grid opacity-25 pointer-events-none" />
      <div
        className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-5 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #8b5cf6, transparent)', filter: 'blur(60px)' }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Section header */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="text-center mb-16"
        >
          <span className="text-xs font-mono text-purple-400 tracking-widest uppercase mb-3 block">
            01 / About
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-black mb-3">
            The <span className="gradient-text">Story</span>
          </h2>
          <p className="text-slate-500 max-w-xl mx-auto leading-relaxed text-sm md:text-base">
            From a student with curiosity to a certified Java developer solving real-world problems.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* ── Left: Avatar + Bio ─────────────────────────────── */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            transition={{ delay: 0.15 }}
            className="flex flex-col items-center lg:items-start gap-8"
          >
            {/* Avatar frame
                FIX: responsive container — 160px on mobile, 220px on md+
                The spinning ring and image have a defined reference. */}
            <div
              className="relative flex-shrink-0"
              style={{ width: 'clamp(160px, 30vw, 220px)', height: 'clamp(160px, 30vw, 220px)' }}
            >
              {/* Spinning conic gradient ring */}
              <div
                className="absolute inset-0 rounded-full animate-spin-conic"
                aria-hidden="true"
                style={{
                  background: 'conic-gradient(from 0deg, #3b82f6, #8b5cf6, #06b6d4, #3b82f6)',
                  padding: '2px',
                  borderRadius: '50%',
                }}
              >
                {/* Dark fill so gradient only shows as border */}
                <div className="w-full h-full rounded-full" style={{ background: '#050508' }} />
              </div>

              {/* Avatar image — inset 8px from the ring */}
              <div
                className="absolute rounded-full overflow-hidden animate-pulse-glow"
                style={{
                  inset: '8px',
                  border: '2px solid rgba(99,102,241,0.3)',
                  zIndex: 10,
                }}
              >
                <img
                  src="/avatar.png"
                  alt="Kishor S — Backend Engineer"
                  className="w-full h-full object-cover object-center"
                  loading="eager"
                  onError={(e) => {
                    // Show emoji fallback if image fails
                    e.currentTarget.style.display = 'none';
                    e.currentTarget.nextElementSibling.style.display = 'flex';
                  }}
                />
                {/* Fallback — hidden by default, shown on image error */}
                <div
                  className="w-full h-full items-center justify-center text-5xl"
                  style={{
                    display: 'none',
                    background: 'linear-gradient(135deg, #1e1b4b, #0f172a)',
                  }}
                >
                  <UserCodeIcon size={32} className="text-white/30" />
                </div>
              </div>

              {/* Oracle cert badge — floating bottom-right of avatar */}
              <motion.a
                href="/Oracle_Certificate.pdf"
                target="_blank"
                rel="noopener noreferrer"
                animate={{ y: [-5, 5, -5] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -bottom-3 -right-3 glass rounded-xl px-3 py-2 text-xs font-semibold whitespace-nowrap cursor-pointer transition-transform duration-300 hover:scale-110"
                style={{
                  border: '1px solid rgba(249,115,22,0.4)',
                  color: '#fb923c',
                  zIndex: 20,
                  boxShadow: '0 4px 14px rgba(249,115,22,0.2)'
                }}
              >
                <MedalIcon size={16} strokeWidth={2} className="inline-block mr-1 -translate-y-0.5" />
                OCP Java SE 17
              </motion.a>
            </div>

            {/* Bio text */}
            <div className="space-y-5 text-center lg:text-left w-full">
              <h3 className="font-display text-2xl font-bold text-white">
                Hi, I&apos;m{' '}
                <span className="gradient-text">Kishor S</span>
              </h3>
              <p className="text-slate-400 leading-relaxed text-sm md:text-base">
                {dynamicBio}
              </p>

              {/* Quick info pills */}
              <div className="flex flex-wrap gap-3 justify-center lg:justify-start pt-4">
                {[
                  { label: 'Location', val: 'Tamil Nadu, IN', icon: <LocationPinIcon size={16} /> },
                  { label: 'Status',   val: 'Open to Work',   icon: <CheckCircleIcon size={16} /> },
                  { label: 'Languages', val: 'Tamil, English', icon: <GlobeIcon size={16} /> },
                ].map(({ label, val, icon }) => (
                  <div key={label} className="glass rounded-xl px-4 py-3 text-xs flex-shrink-0">
                    <div className="text-slate-500 mb-1 flex items-center gap-1.5">
                      {icon}
                      {label}
                    </div>
                    <div className="text-white font-medium">{val}</div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* ── Right: Timeline ────────────────────────────────── */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            transition={{ delay: 0.3 }}
            className="relative"
          >
            <h3 className="font-display text-xl font-bold text-slate-200 mb-8 pl-16">
              Journey Milestones
            </h3>

            {/* Gradient vertical connector line — anchored exactly to icon centre (24px) */}
            <div
              className="absolute timeline-line opacity-40"
              style={{ left: '23.5px', top: '48px', bottom: '16px', width: '1px' }}
            />

            <div className="space-y-6 relative">
              {dynamicTimeline.map((item, i) => (
                <TimelineItem key={i} item={item} index={i} inView={inView} />
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function TimelineItem({ item, index, inView }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 24 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ delay: 0.4 + index * 0.08, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="flex gap-4 group"
    >
      {/* Icon dot — sits on the vertical line */}
      <div
        className="relative z-10 w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 glass transition-transform duration-300 group-hover:scale-110"
        style={{
          border: `1px solid ${item.color}40`,
          boxShadow: `0 0 18px ${item.color}18`,
          color: item.color,
        }}
      >
        {item.icon}
      </div>

      {/* Content card */}
      <div
        className="glass rounded-xl p-5 flex-1 min-w-0 glass-hover"
        style={{ borderLeft: `2px solid ${item.color}40` }}
      >
        <span
          className="text-xs font-mono font-semibold block mb-1"
          style={{ color: item.color }}
        >
          {item.year}
        </span>
        <h4 className="text-white font-semibold text-sm mb-1 leading-snug">{item.title}</h4>
        <p className="text-slate-500 text-xs leading-relaxed">{item.description}</p>
      </div>
    </motion.div>
  );
}
