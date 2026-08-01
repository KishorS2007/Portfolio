import { useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function CustomCursor() {
  const dotX = useMotionValue(-100);
  const dotY = useMotionValue(-100);
  const ringX = useSpring(dotX, { stiffness: 150, damping: 18 });
  const ringY = useSpring(dotY, { stiffness: 150, damping: 18 });
  const isHovering = useRef(false);

  useEffect(() => {
    const move = (e) => {
      dotX.set(e.clientX);
      dotY.set(e.clientY);
    };

    const onEnter = () => { isHovering.current = true; };
    const onLeave = () => { isHovering.current = false; };

    window.addEventListener('mousemove', move);
    document.querySelectorAll('a, button').forEach((el) => {
      el.addEventListener('mouseenter', onEnter);
      el.addEventListener('mouseleave', onLeave);
    });

    return () => {
      window.removeEventListener('mousemove', move);
    };
  }, [dotX, dotY]);

  return (
    <>
      <motion.div
        className="cursor-dot hidden md:block"
        style={{ x: dotX, y: dotY }}
      />
      <motion.div
        className="cursor-ring hidden md:block"
        style={{ x: ringX, y: ringY }}
      />
    </>
  );
}
