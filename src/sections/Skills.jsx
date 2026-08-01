import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { SKILLS } from '../lib/constants';

const FILTER_TABS = Object.keys(SKILLS);

/* ── Skill progress bar ─────────────────────────────────────────── */
function SkillBar({ skill, inView, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -16 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.45, delay, ease: [0.16, 1, 0.3, 1] }}
      className="group"
    >
      <div className="flex justify-between items-center mb-1.5">
        <div className="flex items-center gap-2 min-w-0">
          <span className="flex-shrink-0 flex items-center justify-center w-6 h-6">
            {typeof skill.icon === 'string' && skill.icon.startsWith('http') ? (
              <img src={skill.icon} alt={skill.name} className="w-5 h-5 object-contain drop-shadow-sm" />
            ) : (
              <span className="text-base leading-none">{skill.icon}</span>
            )}
          </span>
          <span className="text-sm font-medium text-slate-200 truncate">{skill.name}</span>
          <span
            className="text-xs px-2 py-0.5 rounded-full flex-shrink-0 hidden sm:inline"
            style={{
              background: `${skill.color}15`,
              color: skill.color,
              border: `1px solid ${skill.color}28`,
            }}
          >
            {skill.category}
          </span>
        </div>
        <span className="text-xs font-mono text-slate-500 flex-shrink-0 ml-2">{skill.level}%</span>
      </div>
      <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          style={{ background: `linear-gradient(90deg, ${skill.color}, ${skill.color}70)` }}
          initial={{ width: 0 }}
          animate={inView ? { width: `${skill.level}%` } : { width: 0 }}
          transition={{ duration: 1.1, delay: delay + 0.2, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>
    </motion.div>
  );
}

/* ── 2D Orbital skill diagram ───────────────────────────────────── */
const ORB_SKILLS = [
  { name: 'Spring Boot', iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/spring/spring-original.svg', r: 120,  angle: 0,   color: '#22c55e' },
  { name: 'MySQL',       iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg', r: 120,  angle: 72,  color: '#06b6d4' },
  { name: 'Postman',     iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postman/postman-original.svg', r: 120,  angle: 144, color: '#ff6c37' },
  { name: 'React',       iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg', r: 120,  angle: 216, color: '#38bdf8' },
  { name: 'JavaScript',  iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg', r: 120,  angle: 288, color: '#f7df1e' },
  { name: 'Python',      iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg', r: 190, angle: 36,  color: '#3b82f6' },
  { name: 'Git',         iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg', r: 190, angle: 108, color: '#f97316' },
  { name: 'HTML5',       iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg', r: 190, angle: 180, color: '#e34f26' },
  { name: 'C++',         iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/cplusplus/cplusplus-original.svg', r: 190, angle: 252, color: '#00599c' },
  { name: 'Tailwind',    iconUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg', r: 190, angle: 324, color: '#38bdf8' },
];

function SkillOrb() {
  const [hovered, setHovered] = useState(null);

  return (
    // FIX: responsive width using clamp so orb scales down on mobile
    <div
      className="skill-orb-wrapper relative"
      style={{ width: 'clamp(320px, 85vw, 480px)', height: 'clamp(320px, 85vw, 480px)', margin: '0 auto' }}
    >
      {/* Center — Java */}
      <div
        className="absolute z-20"
        style={{
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
        }}
      >
        <motion.div
          className="glass flex flex-col items-center justify-center rounded-full"
          style={{
            width: 84,
            height: 84,
            border: '2px solid rgba(249,115,22,0.5)',
          }}
          animate={{
            boxShadow: [
              '0 0 25px rgba(249,115,22,0.3)',
              '0 0 50px rgba(249,115,22,0.55)',
              '0 0 25px rgba(249,115,22,0.3)',
            ],
          }}
          transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg" alt="Java" className="w-10 h-10 object-contain" />
          <span className="text-xs font-bold text-orange-400 mt-1">Java</span>
        </motion.div>
      </div>

      <motion.div
        className="absolute inset-0 pointer-events-none"
        animate={{ rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
      >
        {/* Orbit rings */}
        {[120, 190].map((r) => (
          <div
            key={r}
            className="absolute rounded-full border border-white/5"
            style={{
              width: r * 2,
              height: r * 2,
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
            }}
          />
        ))}

        {/* Orbiting nodes */}
        {ORB_SKILLS.map((s, i) => {
          const rad = (s.angle * Math.PI) / 180;
          const x = Math.cos(rad) * s.r;
          const y = Math.sin(rad) * s.r;
          const isHov = hovered === s.name;

          return (
            <div
              key={s.name}
              className="absolute pointer-events-auto"
              style={{
                top: '50%',
                left: '50%',
                transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`,
                zIndex: isHov ? 30 : 10,
              }}
            >
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
              >
                <motion.div
                  className="flex flex-col items-center gap-1 cursor-pointer"
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.2 + i * 0.08, type: 'spring', stiffness: 260 }}
                  whileHover={{ scale: 1.3 }}
                  onHoverStart={() => setHovered(s.name)}
                  onHoverEnd={() => setHovered(null)}
                >
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center text-lg glass skill-node bg-slate-900/60"
                    style={{
                      border: `1px solid ${s.color}40`,
                      boxShadow: `0 0 14px ${s.color}22`,
                    }}
                  >
                    <img src={s.iconUrl} alt={s.name} className="w-7 h-7 object-contain drop-shadow-md" />
                  </div>
                  <span
                    className="text-xs font-medium whitespace-nowrap transition-opacity duration-200 mt-0.5"
                    style={{
                      color: s.color,
                      opacity: isHov ? 1 : 0,
                      pointerEvents: 'none',
                    }}
                  >
                    {s.name}
                  </span>
                </motion.div>
              </motion.div>
            </div>
          );
        })}
      </motion.div>
    </div>
  );
}

/* ── Skills section ─────────────────────────────────────────────── */
export default function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [activeCategory, setActiveCategory] = useState(FILTER_TABS[0]);

  const filtered = SKILLS[activeCategory] || [];

  return (
    <section
      id="skills"
      ref={ref}
      className="relative py-28 md:py-32"
      style={{ background: '#080810' }}
    >
      <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none" />
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[700px] h-[350px] pointer-events-none opacity-10"
        style={{
          background: 'radial-gradient(ellipse, #8b5cf6, transparent)',
          filter: 'blur(60px)',
        }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-xs font-mono text-purple-400 tracking-widest uppercase mb-3 block">
            03 / Skills
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-black mb-3">
            Tech <span className="gradient-text">Arsenal</span>
          </h2>
          <p className="text-slate-500 max-w-lg mx-auto text-sm md:text-base">
            Java at the core, with a growing orbit of modern backend and full-stack technologies.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left — Skill Orb (overflow-visible so labels don't clip) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.82 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="flex justify-center"
            // FIX: overflow visible on motion wrapper too
            style={{ overflow: 'visible' }}
          >
            <div className="relative" style={{ overflow: 'visible' }}>
              {/* BG glow */}
              <div
                className="absolute inset-0 rounded-full pointer-events-none"
                style={{
                  background: 'radial-gradient(circle, rgba(249,115,22,0.2), transparent 70%)',
                  filter: 'blur(28px)',
                  opacity: 0.25,
                }}
              />
              <SkillOrb />
            </div>
          </motion.div>

          {/* Right — Skill Bars */}
          <div className="space-y-5">
            {/* Filter pills */}
            <div className="flex flex-wrap gap-2 mb-7 justify-center lg:justify-start">
              {FILTER_TABS.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 ${
                    activeCategory === cat
                      ? 'text-white'
                      : 'glass text-slate-400 hover:text-white'
                  }`}
                  style={
                    activeCategory === cat
                      ? {
                          background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
                          boxShadow: '0 0 14px rgba(99,102,241,0.35)',
                          border: 'none',
                        }
                      : { border: '1px solid rgba(255,255,255,0.06)' }
                  }
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Animated bars — key forces remount on filter change to re-run animations */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="space-y-4"
              >
                {filtered.map((skill, i) => (
                  <SkillBar
                    key={skill.name}
                    skill={skill}
                    inView={inView}
                    delay={i * 0.05}
                  />
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
