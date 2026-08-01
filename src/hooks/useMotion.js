import { useEffect, useRef } from 'react';
import { useMotionValue } from 'framer-motion';

export function useMousePosition() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  useEffect(() => {
    const handler = (e) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    window.addEventListener('mousemove', handler);
    return () => window.removeEventListener('mousemove', handler);
  }, [x, y]);

  return { x, y };
}

export function useScrollProgress() {
  const progress = useMotionValue(0);

  useEffect(() => {
    const handler = () => {
      const total = document.body.scrollHeight - window.innerHeight;
      progress.set(total > 0 ? window.scrollY / total : 0);
    };
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, [progress]);

  return progress;
}

export function useAnimatedCounter(target, duration = 2000, decimals = 0) {
  const ref = useRef(null);
  const startRef = useRef(null);
  const frameRef = useRef(null);

  const start = (onUpdate) => {
    const begin = performance.now();
    const animate = (now) => {
      const elapsed = now - begin;
      const t = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - t, 4);
      const value = (eased * target).toFixed(decimals);
      onUpdate(value);
      if (t < 1) frameRef.current = requestAnimationFrame(animate);
    };
    frameRef.current = requestAnimationFrame(animate);
  };

  const stop = () => {
    if (frameRef.current) cancelAnimationFrame(frameRef.current);
  };

  return { start, stop };
}
