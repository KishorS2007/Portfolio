import { useRef, useState, useEffect } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { ExternalLink, X, Clock, ArrowRight } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import { PROJECTS } from '../lib/constants';
import ConstructionIcon from '../components/icons/ConstructionIcon';
import CheckCircleIcon from '../components/icons/CheckCircleIcon';
import RocketIcon from '../components/icons/RocketIcon';

function TiltCard({ project, onClick }) {
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    const rotateX = ((y - cy) / cy) * -8;
    const rotateY = ((x - cx) / cx) * 8;
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
  };

  const handleMouseLeave = () => {
    const card = cardRef.current;
    if (card) card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)';
  };

  const isComingSoon = project.status === 'coming-soon';

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={() => onClick(project)}
      className={`relative glass rounded-2xl overflow-hidden cursor-pointer project-card bg-gradient-to-br ${project.gradient}`}
      style={{
        border: `1px solid ${project.color}20`,
        transition: 'transform 0.15s ease, box-shadow 0.3s ease',
      }}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ boxShadow: `0 25px 60px ${project.color}20` }}
    >
      {/* Top accent line */}
      <div
        className="h-0.5 w-full"
        style={{ background: `linear-gradient(90deg, transparent, ${project.color}, transparent)` }}
      />

      {/* Card content */}
      <div className="p-6">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div
            className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
            style={{
              background: `${project.color}15`,
              border: `1px solid ${project.color}30`,
              color: project.color,
            }}
          >
            {typeof project.icon === 'string' && project.icon.startsWith('http') ? (
              <img src={project.icon} alt={project.title} className="w-7 h-7 object-contain drop-shadow-md" />
            ) : (
              project.icon
            )}
          </div>

          {/* Status badge */}
          {isComingSoon ? (
            <div className="flex items-center gap-1.5 glass px-3 py-1 rounded-full text-xs font-medium text-slate-400 border border-white/10">
              <Clock size={11} />
              Coming Soon
            </div>
          ) : (
            <div
              className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium"
              style={{ background: `${project.color}15`, color: project.color, border: `1px solid ${project.color}30` }}
            >
              <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: project.color }} />
              Live
            </div>
          )}
        </div>

        {/* Title */}
        <h3 className="font-display font-bold text-lg text-white mb-3 leading-snug">
          {project.title}
        </h3>

        {/* Description */}
        <p className="text-slate-500 text-sm leading-relaxed mb-5 line-clamp-3">
          {project.description}
        </p>

        {/* Tech Tags */}
        <div className="flex flex-wrap gap-2 mb-6">
          {project.tags.slice(0, 4).map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-1 rounded-md text-xs font-medium"
              style={{
                background: `${project.color}10`,
                color: project.color,
                border: `1px solid ${project.color}20`,
              }}
            >
              {tag}
            </span>
          ))}
          {project.tags.length > 4 && (
            <span className="px-2.5 py-1 rounded-md text-xs text-slate-600">
              +{project.tags.length - 4}
            </span>
          )}
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition-colors glass px-3 py-1.5 rounded-lg border border-white/5 hover:border-white/15"
            >
              <FaGithub size={12} />
              GitHub
            </a>
            {project.demo && !isComingSoon && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="flex items-center gap-1.5 text-xs text-white transition-colors px-3 py-1.5 rounded-lg"
                style={{ background: `${project.color}25`, border: `1px solid ${project.color}40` }}
              >
                <ExternalLink size={12} />
                Demo
              </a>
            )}
          </div>
          {isComingSoon ? (
            <span className="text-xs text-slate-600 font-mono">In Progress</span>
          ) : (
            <button
              className="flex items-center gap-1 text-xs text-slate-500 hover:text-slate-300 transition-colors"
            >
              Case Study <ArrowRight size={12} />
            </button>
          )}
        </div>
      </div>

      {/* Coming soon overlay — always subtly visible, brighter on hover */}
      {isComingSoon && (
        <div className="absolute inset-0 pointer-events-none">
          <div
            className="absolute inset-0 opacity-[0.03] hover:opacity-[0.07] transition-opacity duration-500"
            style={{ background: `linear-gradient(135deg, ${project.color}, transparent)` }}
          />
        </div>
      )}
    </motion.div>
  );
}

function ProjectModal({ project, onClose }) {
  if (!project) return null;

  // FIX: lock body scroll when modal is open
  // and close on Escape key
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-[200] flex items-center justify-center p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {/* Backdrop */}
      <motion.div
        className="absolute inset-0 bg-black/80 backdrop-blur-md"
        onClick={onClose}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      />

      {/* Modal */}
      <motion.div
        className="relative z-10 glass rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
        style={{ border: `1px solid ${project.color}25` }}
        initial={{ scale: 0.9, opacity: 0, y: 30 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 30 }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      >
        {/* Header stripe */}
        <div
          className="h-1 rounded-t-2xl"
          style={{ background: `linear-gradient(90deg, ${project.color}, ${project.color}60)` }}
        />

        <div className="p-8">
          {/* Close */}
          <button
            onClick={onClose}
            aria-label="Close project modal"
            className="absolute top-4 right-4 glass p-2 rounded-full text-slate-400 hover:text-white transition-colors"
          >
            <X size={18} />
          </button>

          {/* Icon + Title */}
          <div className="flex items-center gap-4 mb-6">
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl"
              style={{ background: `${project.color}15`, border: `1px solid ${project.color}30`, color: project.color }}
            >
              {typeof project.icon === 'string' && project.icon.startsWith('http') ? (
                <img src={project.icon} alt={project.title} className="w-10 h-10 object-contain drop-shadow-md" />
              ) : (
                project.icon
              )}
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span
                  className="text-xs font-mono px-2 py-0.5 rounded-full flex items-center gap-1.5"
                  style={{ background: `${project.color}15`, color: project.color }}
                >
                  {project.status === 'coming-soon' ? (
                    <><ConstructionIcon size={12} /> In Development</>
                  ) : (
                    <><CheckCircleIcon size={12} /> Live</>
                  )}
                </span>
              </div>
              <h3 className="font-display text-2xl font-bold text-white">{project.title}</h3>
            </div>
          </div>

          {/* Description */}
          <p className="text-slate-400 leading-relaxed mb-6">{project.description}</p>

          {/* Coming soon notice */}
          {project.status === 'coming-soon' && (
            <motion.div
              className="glass rounded-xl p-5 mb-6 text-center"
              style={{ border: `1px solid ${project.color}20`, background: `${project.color}05` }}
              animate={{ opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <div className="mb-3 flex justify-center text-slate-300">
                <RocketIcon size={32} strokeWidth={1.5} />
              </div>
              <div className="text-white font-semibold mb-1">This project is coming soon</div>
              <div className="text-slate-500 text-sm">
                Currently in development. The architecture, design, and implementation details above reflect the planned scope.
              </div>
            </motion.div>
          )}

          {/* Tech Stack */}
          <div className="mb-6">
            <h4 className="text-slate-400 text-sm font-semibold mb-3 uppercase tracking-wider">Tech Stack</h4>
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1.5 rounded-lg text-sm font-medium"
                  style={{
                    background: `${project.color}10`,
                    color: project.color,
                    border: `1px solid ${project.color}25`,
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Links */}
          <div className="flex gap-3">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 glass px-5 py-2.5 rounded-xl text-sm font-semibold text-white border border-white/10 hover:border-white/20 transition-all"
            >
              <FaGithub size={16} />
              GitHub Repository
            </a>
            {project.demo && project.status !== 'coming-soon' && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white transition-all"
                style={{ background: `linear-gradient(135deg, ${project.color}, ${project.color}80)` }}
              >
                <ExternalLink size={16} />
                Live Demo
              </a>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [selected, setSelected] = useState(null);

  return (
    <section
      id="projects"
      ref={ref}
      className="relative py-28 md:py-32 overflow-hidden"
      style={{ background: '#080810' }}
    >
      <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <span className="text-xs font-mono text-cyan-400 tracking-widest uppercase mb-3 block">
            05 / Projects
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-black mb-3">
            Building the <span className="gradient-text">Future</span>
          </h2>
          <p className="text-slate-500 max-w-xl mx-auto leading-relaxed">
            Real-world Spring Boot & React projects in active development.
            Watch this space — each one ships when it meets production standards.
          </p>
        </motion.div>

        {/* Notice Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
          className="glass rounded-2xl p-5 mb-10 flex items-start gap-4 border border-indigo-500/20 bg-indigo-500/5"
        >
          <div
            className="w-10 h-10 rounded-xl flex-shrink-0 flex items-center justify-center text-indigo-400"
            style={{ background: 'rgba(99,102,241,0.1)', border: '1px solid rgba(99,102,241,0.2)' }}
          >
            <RocketIcon size={20} />
          </div>
          <div>
            <p className="text-white font-semibold text-sm">Coming Soon — Building Real World Spring Boot &amp; React Projects</p>
            <p className="text-slate-500 text-xs mt-1">
              These projects are being built alongside coursework and will be pushed to{' '}
              <a href="https://github.com/KishorS2007" className="text-indigo-400 hover:underline" target="_blank" rel="noopener noreferrer">
                GitHub
              </a>{' '}
              as they reach production quality. Follow for updates.
            </p>
          </div>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS.map((project) => (
            <TiltCard key={project.id} project={project} onClick={setSelected} />
          ))}
        </div>

        {/* GitHub CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6 }}
          className="mt-12 text-center"
        >
          <a
            href="https://github.com/KishorS2007"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 glass px-8 py-4 rounded-full text-sm font-semibold text-white border border-white/10 hover:border-white/20 transition-all hover:bg-white/5"
          >
            <FaGithub size={18} />
            Follow on GitHub for Updates
            <ArrowRight size={16} />
          </a>
        </motion.div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selected && (
          <ProjectModal project={selected} onClose={() => setSelected(null)} />
        )}
      </AnimatePresence>
    </section>
  );
}
