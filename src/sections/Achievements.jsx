import { useRef, useState, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import { ACHIEVEMENTS } from '../lib/constants';
import { useLeetCodeData } from '../hooks/useLeetCodeData';
import MedalIcon from '../components/icons/MedalIcon';

function CounterCard({ item, inView, delay }) {
  const [value, setValue] = useState(0);
  const started = useRef(false);
  const prevTarget = useRef(item.value);

  useEffect(() => {
    // If target updates after animation starts (e.g. dynamic API data loads in)
    if (started.current && item.value !== prevTarget.current && !item.isText) {
      setValue(item.value);
      prevTarget.current = item.value;
    }

    if (!inView || started.current || item.isText) return;
    started.current = true;
    const target = item.value;
    const decimals = item.decimals || 0;
    const duration = 2200;
    const start = performance.now();

    const animate = (now) => {
      const elapsed = now - start;
      const t = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - t, 4);
      setValue(parseFloat((eased * target).toFixed(decimals)));
      if (t < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [inView, item]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40, scale: 0.95 }}
      animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay }}
      className={`relative h-full glass glass-hover rounded-2xl p-8 flex flex-col items-center justify-center text-center group overflow-hidden bg-gradient-to-br ${item.bgGradient}`}
      style={{ border: `1px solid ${item.borderColor}` }}
      whileHover={{ y: -6, boxShadow: `0 20px 50px ${item.borderColor}` }}
    >
      {/* BG glow */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          background: `radial-gradient(circle at 50% 50%, ${item.borderColor.replace('0.3', '0.08')}, transparent 70%)`,
        }}
      />

      {/* Icon */}
      <div
        className="text-4xl mb-4 w-16 h-16 rounded-2xl flex items-center justify-center glass"
        style={{ border: `1px solid ${item.borderColor}`, fontSize: '1.8rem' }}
      >
        {item.icon}
      </div>

      {/* Value */}
      <div
        className="font-display font-black mb-2 leading-none"
        style={{
          color: item.color,
          fontSize: item.isText ? '2.5rem' : '3rem',
          textShadow: `0 0 30px ${item.color}60`,
        }}
      >
        {item.isText
          ? item.textValue
          : `${item.decimals ? value.toFixed(item.decimals) : Math.floor(value)}${item.suffix}`}
      </div>

      {/* Label */}
      <div className="text-white font-semibold text-base mb-2">{item.label}</div>
      <div className="text-slate-500 text-xs leading-relaxed">{item.description}</div>

      {/* Subtext (for Oracle cert) */}
      {item.subtext && (
        <div
          className="mt-3 text-xs font-mono px-3 py-1 rounded-full"
          style={{ background: `${item.color}15`, color: item.color }}
        >
          {item.subtext}
        </div>
      )}

      {/* Shimmer effect */}
      <div className="shimmer-line absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none rounded-2xl" />
    </motion.div>
  );
}

export default function Achievements() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const { data } = useLeetCodeData();

  // Compute dynamic achievements
  const dynamicAchievements = ACHIEVEMENTS.map(item => {
    if (item.id === 1 && data?.profile) {
      const totalSolved = parseInt(data.profile.solvedProblem || data.profile.totalSolved || 0, 10);
      if (totalSolved > 0) {
        // Round down to nearest 50 (e.g., 623 -> 600, 680 -> 650)
        const roundedSolved = Math.floor(totalSolved / 50) * 50;
        return { ...item, value: roundedSolved };
      }
    }
    return item;
  });

  return (
    <section
      id="achievements"
      ref={ref}
      className="relative py-28 md:py-32 overflow-hidden"
      style={{ background: 'radial-gradient(ellipse 60% 40% at 50% 0%, rgba(99,102,241,0.05) 0%, transparent 60%)' }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-xs font-mono text-blue-400 tracking-widest uppercase mb-3 block">
            02 / Achievements
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-black mb-3">
            By the <span className="gradient-text">Numbers</span>
          </h2>
          <p className="text-slate-500 max-w-lg mx-auto leading-relaxed">
            Milestones that define the journey — each number represents hours of focused practice.
          </p>
        </motion.div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {dynamicAchievements.map((item, i) => (
            <CounterCard key={item.id} item={item} inView={inView} delay={i * 0.1} />
          ))}
        </div>

        {/* Oracle Cert Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5, duration: 0.7 }}
          className="mt-12 relative glass rounded-2xl p-8 overflow-hidden"
          style={{ border: '1px solid rgba(249,115,22,0.2)' }}
        >
          <div
            className="absolute inset-0 opacity-5 pointer-events-none"
            style={{
              background: 'linear-gradient(135deg, #f97316, #7c3aed)',
            }}
          />
          <div className="relative z-10 flex flex-col md:flex-row items-center gap-6">
            <div className="w-20 h-20">
              <MedalIcon size={80} strokeWidth={1.5} className="text-orange-400" style={{ filter: 'drop-shadow(0 10px 15px rgba(249,115,22,0.3))' }} />
            </div>
            <div className="flex-1 text-center md:text-left">
              <div className="text-xs font-mono text-orange-400 tracking-widest uppercase mb-2">
                Oracle Certified Professional
              </div>
              <h3 className="font-display text-2xl font-bold text-white mb-2">
                Java SE 17 Developer
              </h3>
              <p className="text-slate-400 text-sm">
                Industry-recognized certification demonstrating advanced Java programming expertise including modules, records, sealed classes, and modern API features.
              </p>
              <div className="mt-5 flex justify-center md:justify-start">
                <a
                  href="src/certificates/OrcaleECertificate.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold text-white transition-all duration-300 hover:scale-105 group"
                  style={{
                    background: 'linear-gradient(135deg, #f97316, #ea580c)',
                    boxShadow: '0 8px 20px -6px rgba(249,115,22,0.6)'
                  }}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="transition-transform group-hover:rotate-12 group-hover:scale-110"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
                  View Certificate
                </a>
              </div>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="glass rounded-xl px-6 py-4 text-center" style={{ border: '1px solid rgba(249,115,22,0.3)' }}>
                <div className="text-xs text-slate-500 mb-1">Credential ID</div>
                <div className="font-mono text-orange-400 font-semibold text-sm">1O3395803OCPJSE17</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
