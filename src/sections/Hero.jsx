import { useEffect, useRef, useState, Suspense, lazy } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Mail, Code2 } from 'lucide-react';
import { FaGithub, FaLinkedin, FaJava, FaReact, FaPython } from 'react-icons/fa';
import { SiSpring, SiLeetcode, SiMysql } from 'react-icons/si';
import { PERSONAL } from '../lib/constants';

const ParticleCanvas = lazy(() => import('../components/three/ParticleGalaxy'));

/* ── Character reveal animation ───────────────────────────────── */
const CHAR_VARIANTS = {
  hidden: { opacity: 0, y: 40, rotateX: -90 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: { delay: i * 0.04, duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  }),
};

/* ── Watercolor pigment palette ────────────────────────────────── */
const PIGMENT_COLORS = [
  [6, 182, 212],    // Cyan
  [139, 92, 246],   // Purple
  [236, 72, 153],   // Magenta / Pink
  [59, 130, 246],   // Blue
  [16, 185, 129],   // Teal
  [251, 146, 60],   // Warm Orange
  [99, 102, 241],   // Indigo
];

function AnimatedName({ text }) {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const mouseRef = useRef({ x: -999, y: -999, active: false });
  const timeRef = useRef(0);
  const blobsRef = useRef([]);
  const fontCacheRef = useRef('');
  const dimsRef = useRef({ w: 0, h: 0, pad: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    let destroyed = false;

    const resize = () => {
      const rect = container.getBoundingClientRect();
      const pad = Math.max(24, rect.height * 0.25); // generous padding for clipping
      const w = rect.width + pad * 2;
      const h = rect.height + pad * 2;
      dimsRef.current = { w, h, pad };
      
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = w + 'px';
      canvas.style.height = h + 'px';
      canvas.style.left = -pad + 'px';
      canvas.style.top = -pad + 'px';

      const textEl = container.querySelector('[data-text-ref]');
      if (textEl) {
        const cs = window.getComputedStyle(textEl);
        fontCacheRef.current = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
      }

      const blobs = [];
      const count = 35;
      for (let i = 0; i < count; i++) {
        const nx = i / (count - 1);
        const baseY = h * 0.5 + (Math.random() - 0.5) * h * 0.5;
        blobs.push({
          baseX: nx * w,
          baseY: baseY,
          x: nx * w,
          y: baseY,
          vx: 0,
          vy: 0,
          maxR: h * (0.4 + Math.random() * 0.5),
          color: PIGMENT_COLORS[i % PIGMENT_COLORS.length],
          phase: Math.random() * Math.PI * 2,
          wobbleSpeed: 0.4 + Math.random() * 0.7,
          wobbleAmp: 0.08 + Math.random() * 0.14,
        });
      }
      blobsRef.current = blobs;
    };

    const render = () => {
      if (destroyed) return;
      const { w, h } = dimsRef.current;
      if (w === 0) { requestAnimationFrame(render); return; }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      timeRef.current += 0.016;
      const t = timeRef.current;
      const mouse = mouseRef.current;

      const font = fontCacheRef.current || `900 ${h * 0.75}px system-ui`;

      // Draw solid white text mask
      ctx.font = font;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#ffffff';
      
      // Fine-tune vertical centering. Canvas 'middle' is often slightly higher than DOM text.
      // Adding ~4% of height helps it perfectly overlay the DOM text.
      ctx.fillText(text, w / 2, h / 2 + h * 0.02);

      // Clip to text
      ctx.globalCompositeOperation = 'source-atop';

      for (const blob of blobsRef.current) {
        // FIX: snappier response to the cursor — lower friction (less drag)
        // and a stronger, longer-reaching repulsion so ink moves with the
        // mouse instead of trailing behind it.
        const spring = 0.05;
        const friction = 0.78;

        blob.vx += (blob.baseX - blob.x) * spring;
        blob.vy += (blob.baseY - blob.y) * spring;

        if (mouse.active) {
          const dx = blob.x - mouse.x;
          const dy = blob.y - mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const maxDist = 220;
          if (dist < maxDist && dist > 0) {
            const force = Math.pow((maxDist - dist) / maxDist, 2);
            const push = 10.0;
            blob.vx += (dx / dist) * force * push;
            blob.vy += (dy / dist) * force * push;
          }
        }

        blob.vx *= friction;
        blob.vy *= friction;

        // Clamp top speed so the snappier forces don't cause overshoot/jitter
        const speed = Math.sqrt(blob.vx * blob.vx + blob.vy * blob.vy);
        const maxSpeed = h * 0.12;
        if (speed > maxSpeed) {
          blob.vx = (blob.vx / speed) * maxSpeed;
          blob.vy = (blob.vy / speed) * maxSpeed;
        }

        blob.x += blob.vx;
        blob.y += blob.vy;

        const r = blob.maxR;
        const wx = Math.sin(t * blob.wobbleSpeed + blob.phase) * blob.wobbleAmp * r;
        const wy = Math.cos(t * blob.wobbleSpeed * 0.65 + blob.phase + 1.2) * blob.wobbleAmp * r * 0.6;

        const cx = blob.x + wx;
        const cy = blob.y + wy;
        const [cr, cg, cb] = blob.color;
        
        const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
        grad.addColorStop(0, `rgba(${cr},${cg},${cb},1)`);
        grad.addColorStop(0.4, `rgba(${cr},${cg},${cb},0.8)`);
        grad.addColorStop(0.8, `rgba(${cr},${cg},${cb},0.3)`);
        grad.addColorStop(1, `rgba(${cr},${cg},${cb},0)`);

        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);
      }

      ctx.globalCompositeOperation = 'source-over';
      requestAnimationFrame(render);
    };

    resize();
    requestAnimationFrame(render);

    const ro = new ResizeObserver(resize);
    ro.observe(container);

    return () => {
      destroyed = true;
      ro.disconnect();
    };
  }, [text]);

  return (
    <span
      ref={containerRef}
      className="inline-block relative cursor-default"
      onMouseMove={(e) => {
        const rect = containerRef.current.getBoundingClientRect();
        const { pad } = dimsRef.current;
        mouseRef.current = {
          x: e.clientX - rect.left + pad,
          y: e.clientY - rect.top + pad,
          active: true,
        };
      }}
      onMouseLeave={() => {
        mouseRef.current.active = false;
      }}
      style={{ perspective: '800px' }}
    >
      <motion.span
        data-text-ref
        className="relative z-10 flex text-white"
        initial={{ opacity: 1 }}
        animate={{ opacity: 0 }}
        transition={{ duration: 0.55, ease: 'easeOut' }}
      >
        {text.split('').map((char, i) => (
          <motion.span
            key={i}
            custom={i}
            variants={CHAR_VARIANTS}
            initial="hidden"
            animate="visible"
            style={{ display: char === ' ' ? 'inline' : 'inline-block' }}
          >
            {char === ' ' ? '\u00A0' : char}
          </motion.span>
        ))}
      </motion.span>

      <motion.canvas
        ref={canvasRef}
        className="absolute pointer-events-none z-20"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.55, ease: 'easeIn' }}
      />
    </span>
  );
}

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

      {/* 3D Particle Galaxy — lazy-loaded */}
      <div className="absolute inset-0 pointer-events-none">
        <Suspense fallback={null}>
          <ParticleCanvas />
        </Suspense>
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
        <h1 className="font-display text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-black tracking-tight mb-5 leading-none">
          <AnimatedName text="Kishor S" />
        </h1>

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
            { label: '600+ LeetCode', color: '#fbbf24' },
            { label: 'Oracle Certified', color: '#f97316' },
            { label: 'CGPA 8.36', color: '#38bdf8' },
            { label: 'Java SE 17', color: '#ef4444' },
          ].map(({ label, color }) => (
            <span
              key={label}
              className="px-4 py-2 rounded-full text-xs font-bold drop-shadow-sm"
              style={{
                color,
                border: `1px solid ${color}50`,
                background: `${color}25`,
              }}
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