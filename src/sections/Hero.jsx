import { useEffect, useRef, useState, Suspense, lazy } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Mail, Code2 } from 'lucide-react';
import { FaGithub, FaLinkedin, FaJava, FaReact, FaPython } from 'react-icons/fa';
import { SiSpring, SiLeetcode, SiMysql } from 'react-icons/si';
import { PERSONAL } from '../lib/constants';
import { useLeetCodeData } from '../hooks/useLeetCodeData';

const ParticleCanvas = lazy(() => import('../components/three/ParticleGalaxy'));



/* ── Typewriter ────────────────────────────────────────────────── */
function TypewriterRoles({ roles }) {
  const [idx, setIdx] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [deleting, setDeleting] = useState(false);
  const speed = deleting ? 35 : 75;

  useEffect(() => {
    const target = roles[idx];
    let timer;
    if (!deleting && displayed === target) {
      timer = setTimeout(() => setDeleting(true), 2400);
    } else if (deleting && displayed === '') {
      setDeleting(false);
      setIdx((i) => (i + 1) % roles.length);
    } else {
      timer = setTimeout(() => {
        setDisplayed(
          deleting
            ? target.slice(0, displayed.length - 1)
            : target.slice(0, displayed.length + 1)
        );
      }, speed);
    }
    return () => clearTimeout(timer);
  }, [displayed, deleting, idx, roles, speed]);

  return (
    <span
      className="text-slate-300 font-mono text-sm md:text-base lg:text-lg"
      style={{ minHeight: '1.5em', display: 'inline-block' }}
    >
      {displayed}
      <span className="typewriter-cursor" />
    </span>
  );
}

/* ── Neural Network Canvas ─────────────────────────────────────── */
function NeuralNetworkCanvas() {
  const canvasRef = useRef(null);
  const mouseRef = useRef({ x: -999, y: -999 });
  const nodesRef = useRef([]);
  const animRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
      initNodes();
    };

    const initNodes = () => {
      const count = Math.min(
        Math.floor((canvas.width * canvas.height) / 14000),
        80 // cap for performance
      );
      nodesRef.current = Array.from({ length: Math.max(count, 30) }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: Math.random() * 1.5 + 0.8,
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const nodes = nodesRef.current;
      const mouse = mouseRef.current;
      const maxDist = 130;

      nodes.forEach((n) => {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > canvas.width) n.vx *= -1;
        if (n.y < 0 || n.y > canvas.height) n.vy *= -1;

        // Mouse repel — gentle
        const dx = n.x - mouse.x;
        const dy = n.y - mouse.y;
        const d = Math.sqrt(dx * dx + dy * dy);
        if (d < 90 && d > 0) {
          const force = (90 - d) / 90;
          n.vx += (dx / d) * force * 0.25;
          n.vy += (dy / d) * force * 0.25;
          // clamp speed
          const speed = Math.sqrt(n.vx * n.vx + n.vy * n.vy);
          if (speed > 1.5) { n.vx = (n.vx / speed) * 1.5; n.vy = (n.vy / speed) * 1.5; }
        }

        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(99,102,241,0.55)';
        ctx.fill();
      });

      for (let i = 0; i < nodes.length; i++) {
        // Node-to-node connections
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < maxDist) {
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.strokeStyle = `rgba(99,102,241,${(1 - d / maxDist) * 0.22})`;
            ctx.lineWidth = 0.7;
            ctx.stroke();
          }
        }

        // Mouse connections
        const dx = nodes[i].x - mouse.x;
        const dy = nodes[i].y - mouse.y;
        const d = Math.sqrt(dx * dx + dy * dy);
        if (d < 150) {
          ctx.beginPath();
          ctx.moveTo(nodes[i].x, nodes[i].y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = `rgba(6,182,212,${(1 - d / 150) * 0.45})`;
          ctx.lineWidth = 0.9;
          ctx.stroke();
        }
      }

      animRef.current = requestAnimationFrame(draw);
    };

    // FIX: Listen on window for mouse, not canvas — so mouse tracking
    // works even when pointer-events on canvas is 'none'
    const onMouse = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };
    const onLeave = () => { mouseRef.current = { x: -999, y: -999 }; };

    resize();
    draw();

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    window.addEventListener('mousemove', onMouse);
    window.addEventListener('mouseleave', onLeave);

    return () => {
      cancelAnimationFrame(animRef.current);
      ro.disconnect();
      window.removeEventListener('mousemove', onMouse);
      window.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  return (
    // FIX: pointer-events:none so canvas never blocks button clicks
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full"
      style={{ opacity: 0.55, pointerEvents: 'none' }}
    />
  );
}

/* ── Floating tech icon circles ────────────────────────────────── */
const FLOAT_ICONS = [
  { Icon: FaJava,     key: 'Java',     top: '13%', left: '9%',   delay: 0,   color: '#f97316', cls: 'animate-float',    bg: 'rgba(249,115,22,0.08)' },
  { Icon: SiSpring,   key: 'Spring',   top: '10%', right: '11%', delay: 0.5, color: '#22c55e', cls: 'animate-float-d1', bg: 'rgba(34,197,94,0.08)' },
  { Icon: FaReact,    key: 'React',    top: '43%', left: '5%',   delay: 0.8, color: '#38bdf8', cls: 'animate-float-d1', bg: 'rgba(56,189,248,0.08)' },
  { Icon: FaPython,   key: 'Python',   top: '40%', right: '5%',  delay: 1.2, color: '#a78bfa', cls: 'animate-float-d2', bg: 'rgba(167,139,250,0.08)' },
  { Icon: SiLeetcode, key: 'LeetCode', top: '65%', left: '7%',   delay: 1,   color: '#fbbf24', cls: 'animate-float-d2', bg: 'rgba(251,191,36,0.08)' },
  { Icon: SiMysql,    key: 'MySQL',    top: '68%', right: '7%',  delay: 1.5, color: '#06b6d4', cls: 'animate-float-d3', bg: 'rgba(6,182,212,0.08)' },
];

/* ── Magnetic CTA button ───────────────────────────────────────── */
function MagneticButton({ children, onClick, primary, ariaLabel }) {
  const ref = useRef(null);

  const handleMouse = (e) => {
    const btn = ref.current;
    if (!btn) return;
    const rect = btn.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    // FIX: incorporate scale in the DOM transform so Framer whileHover isn't needed
    btn.style.transform = `translate(${dx * 0.22}px, ${dy * 0.22}px) scale(1.05)`;
  };

  const handleLeave = () => {
    if (ref.current) ref.current.style.transform = '';
  };

  return (
    <motion.button
      ref={ref}
      onClick={onClick}
      onMouseMove={handleMouse}
      onMouseLeave={handleLeave}
      aria-label={ariaLabel}
      className={`flex items-center gap-2 px-8 py-4 rounded-full font-semibold text-sm transition-colors duration-300 ${
        primary
          ? 'text-white'
          : 'text-slate-300 glass border-white/10 hover:border-white/20 hover:text-white'
      }`}
      style={primary ? {
        background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
        boxShadow: '0 0 30px rgba(99,102,241,0.4)',
      } : {}}
      whileTap={{ scale: 0.97 }}
    >
      {children}
    </motion.button>
  );
}

/* ── Hero ──────────────────────────────────────────────────────── */
export default function Hero() {
  const { data } = useLeetCodeData();
  const totalSolved = data?.profile?.solvedProblem || data?.profile?.totalSolved || 600;

  const scrollToNext = () =>
    document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
      style={{
        background:
          'radial-gradient(ellipse 80% 60% at 50% -10%, rgba(59,130,246,0.12) 0%, transparent 60%), #050508',
      }}
    >
      {/* Neural Network — pointer-events none, so it never blocks clicks */}
      <div className="absolute inset-0 pointer-events-none">
        <NeuralNetworkCanvas />
      </div>

      {/* Floating Tech Icon Circles — md+ breakpoint */}
      {FLOAT_ICONS.map(({ Icon, key, top, left, right, color, bg, cls, delay }) => (
        <motion.div
          key={key}
          initial={{ opacity: 0, scale: 0.3 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: delay + 1.2, duration: 0.7, type: 'spring', stiffness: 160, damping: 18 }}
          className={`absolute hidden md:flex items-center justify-center pointer-events-none ${cls}`}
          style={{
            top, left, right,
            width: '80px',
            height: '80px',
            background: bg,
            border: `1px solid ${color}28`,
            borderRadius: '50%',
            boxShadow: `0 0 28px ${color}22, inset 0 0 28px ${color}06`,
            backdropFilter: 'blur(16px)',
            animationDelay: `${delay}s`,
          }}
          aria-hidden="true"
        >
          <Icon size={34} color={color} />
        </motion.div>
      ))}



      {/* ── Main Content ─────────────────────────────────────────── */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto w-full">

        {/* Available badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2  rounded-full px-5 py-4 mb-10 text-xs font-semibold"
        >
        </motion.div>

        {/* Name */}
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-black tracking-tight mb-5 leading-none text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-300 to-purple-500"
          style={{ textShadow: '0 0 40px rgba(139,92,246,0.3)' }}
        >
          Kishor S
        </motion.h1>

        {/* Gradient underline */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 0.8, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto mb-6 h-1 rounded-full"
          style={{
            width: '220px',
            background: 'linear-gradient(90deg, #3b82f6, #8b5cf6, #06b6d4)',
            boxShadow: '0 0 20px rgba(139,92,246,0.6)',
          }}
        />

        {/* Static subtitle */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0, duration: 0.6 }}
          className="flex items-center justify-center gap-3 mb-5"
        >
          <span className="text-slate-200 font-semibold text-lg md:text-xl tracking-wide">Spring Boot Developer</span>
          <span className="text-slate-600 text-xl font-light">|</span>
          <span className="text-slate-200 font-semibold text-lg md:text-xl tracking-wide">Backend Engineer</span>
        </motion.div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          className="text-slate-300 font-medium text-sm md:text-base max-w-md mx-auto mb-10 leading-relaxed drop-shadow-md"
        >
          {PERSONAL.tagline}
        </motion.p>

        {/* Stat Pills */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4, duration: 0.6 }}
          className="flex flex-wrap items-center justify-center gap-3 mb-10"
        >
          {[
            `${totalSolved}+ LeetCode`,
            'Oracle Certified',
            'CGPA 8.25',
            'Java SE 17',
          ].map((label) => (
            <span
              key={label}
              className="px-4 py-2 rounded-full text-xs font-medium text-slate-300 glass border border-white/10 shadow-sm"
            >
              {label}
            </span>
          ))}
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.6, duration: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8"
        >
          <MagneticButton
            onClick={() =>
              document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' })
            }
            primary
            ariaLabel="View my projects"
          >
            <Code2 size={16} />
            View Projects
          </MagneticButton>
          <MagneticButton
            onClick={() =>
              document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
            }
            ariaLabel="Get in touch with me"
          >
            <Mail size={16} />
            Get In Touch
          </MagneticButton>
        </motion.div>

        {/* Social Links */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8, duration: 0.6 }}
          className="flex items-center justify-center gap-4"
        >
          {[
            { href: PERSONAL.github, Icon: FaGithub, label: 'GitHub' },
            { href: PERSONAL.linkedin, Icon: FaLinkedin, label: 'LinkedIn' },
            { href: `mailto:${PERSONAL.email}`, Icon: Mail, label: 'Email' },
          ].map(({ href, Icon, label }) => (
            <motion.a
              key={label}
              href={href}
              target={href.startsWith('http') ? '_blank' : undefined}
              rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
              className="w-12 h-12 glass rounded-full flex items-center justify-center text-slate-400 hover:text-white transition-colors border border-white/8"
              whileHover={{ scale: 1.15, boxShadow: '0 0 22px rgba(99,102,241,0.45)', borderColor: 'rgba(99,102,241,0.4)' }}
              whileTap={{ scale: 0.9 }}
              aria-label={label}
            >
              <Icon size={18} />
            </motion.a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}