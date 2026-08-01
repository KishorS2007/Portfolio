import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { EDUCATION } from '../lib/constants';
import LocationPinIcon from '../components/icons/LocationPinIcon';
import TrophyIcon from '../components/icons/TrophyIcon';

function ProgressBar({ value, max, color, inView }) {
  const pct = (value / max) * 100;
  return (
    <div className="mt-3">
      <div className="flex justify-between text-xs mb-1.5 text-slate-500">
        <span>Score</span>
        <span style={{ color }}>{value} / {max}</span>
      </div>
      <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          style={{ background: `linear-gradient(90deg, ${color}, ${color}80)` }}
          initial={{ width: 0 }}
          animate={inView ? { width: `${pct}%` } : { width: 0 }}
          transition={{ duration: 1.4, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>
    </div>
  );
}

export default function Education() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section
      id="education"
      ref={ref}
      className="relative py-28 md:py-32 overflow-hidden"
      style={{
        background: 'radial-gradient(ellipse 60% 40% at 30% 50%, rgba(59,130,246,0.04) 0%, transparent 60%)',
      }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <span className="text-xs font-mono text-blue-400 tracking-widest uppercase mb-3 block">
            06 / Education
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-black mb-3">
            Academic <span className="gradient-text">Journey</span>
          </h2>
          <p className="text-slate-500 max-w-lg mx-auto">
            A foundation built on consistency, discipline, and a love for learning.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="max-w-3xl mx-auto relative">
          {/* Vertical connector line */}
          <div className="absolute left-6 top-8 bottom-8 w-px timeline-line opacity-30 hidden md:block" />

          <div className="space-y-8">
            {EDUCATION.map((edu, i) => (
              <motion.div
                key={edu.id}
                initial={{ opacity: 0, x: -30 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: i * 0.15, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="md:flex gap-6 group"
              >
                {/* Icon dot */}
                <div
                  className="relative z-10 hidden md:flex w-12 h-12 rounded-xl items-center justify-center flex-shrink-0 glass transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg"
                  style={{
                    border: `1px solid ${edu.color}40`,
                    boxShadow: `0 0 20px ${edu.color}15`,
                    marginTop: '0px',
                    color: edu.color,
                  }}
                >
                  {edu.icon}
                </div>

                {/* Card */}
                <motion.div
                  className="flex-1 glass glass-hover rounded-2xl p-6 overflow-hidden"
                  style={{ borderLeft: `2px solid ${edu.color}40` }}
                  whileHover={{ x: 4 }}
                  transition={{ duration: 0.2 }}
                >
                  {/* Period badge */}
                  <div className="flex items-start justify-between mb-3 flex-wrap gap-2">
                    <span
                      className="font-mono text-xs px-3 py-1 rounded-full"
                      style={{
                        background: `${edu.color}15`,
                        color: edu.color,
                        border: `1px solid ${edu.color}30`,
                      }}
                    >
                      {edu.period}
                    </span>
                    <span className="md:hidden" style={{ color: edu.color }}>
                      {edu.icon}
                    </span>
                  </div>

                  {/* Degree */}
                  <h3 className="font-display font-bold text-lg text-white mb-1">
                    {edu.degree}
                  </h3>

                  {/* Institution */}
                  <p className="text-slate-400 text-sm mb-1">
                    {edu.institution}
                  </p>
                  <p className="text-slate-600 text-xs mb-3 flex items-center gap-1.5">
                    <LocationPinIcon size={14} className="text-slate-500" strokeWidth={2} />
                    {edu.location}
                  </p>

                  {/* Score with animated progress */}
                  <div
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-semibold mb-3"
                    style={{
                      background: `${edu.color}15`,
                      color: edu.color,
                      border: `1px solid ${edu.color}25`,
                    }}
                  >
                    <TrophyIcon size={16} strokeWidth={2.5} /> {edu.score}
                  </div>

                  <ProgressBar
                    value={edu.scoreValue}
                    max={edu.maxScore}
                    color={edu.color}
                    inView={inView}
                  />

                  {/* Highlights */}
                  <div className="flex flex-wrap gap-2 mt-4">
                    {edu.highlights.map((h) => (
                      <span
                        key={h}
                        className="text-xs glass px-3 py-1 rounded-full text-slate-400 border border-white/5"
                      >
                        {h}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
