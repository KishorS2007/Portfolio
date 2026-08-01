import { useRef, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';

function Galaxy() {
  const ref = useRef();
  const { viewport } = useThree();
  const mouseRef = useRef({ x: 0, y: 0 });
  const count = 4000;

  // Track mouse for parallax tilt
  useMemo(() => {
    const onMove = (e) => {
      // Normalize to -1..1
      mouseRef.current = {
        x: (e.clientX / window.innerWidth - 0.5) * 2,
        y: -(e.clientY / window.innerHeight - 0.5) * 2,
      };
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const colorOptions = [
      new THREE.Color('#3b82f6'),
      new THREE.Color('#8b5cf6'),
      new THREE.Color('#06b6d4'),
      new THREE.Color('#6366f1'),
    ];

    for (let i = 0; i < count; i++) {
      // Spiral galaxy layout
      const arm = Math.floor(Math.random() * 3);
      const angle = (arm * (Math.PI * 2)) / 3 + Math.random() * 0.8;
      const radius = Math.pow(Math.random(), 0.5) * 4;
      const spread = radius * 0.25;

      pos[i * 3] = Math.cos(angle + radius * 0.5) * radius + (Math.random() - 0.5) * spread;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 0.6;
      pos[i * 3 + 2] = Math.sin(angle + radius * 0.5) * radius + (Math.random() - 0.5) * spread;

      const c = colorOptions[Math.floor(Math.random() * colorOptions.length)];
      const brightness = 0.4 + Math.random() * 0.6;
      col[i * 3] = c.r * brightness;
      col[i * 3 + 1] = c.g * brightness;
      col[i * 3 + 2] = c.b * brightness;
    }

    return [pos, col];
  }, []);

  useFrame((state) => {
    if (!ref.current) return;

    // Base slow rotation
    ref.current.rotation.y = state.clock.elapsedTime * 0.04;

    // Subtle mouse parallax tilt — lerp toward target for smooth feel
    const targetX = mouseRef.current.y * 0.08; // ±8° pitch
    const targetZ = mouseRef.current.x * 0.05; // ±5° roll
    ref.current.rotation.x = THREE.MathUtils.lerp(
      ref.current.rotation.x,
      targetX,
      0.03
    );
    ref.current.rotation.z = THREE.MathUtils.lerp(
      ref.current.rotation.z,
      targetZ,
      0.03
    );
  });

  return (
    <Points ref={ref} positions={positions} colors={colors} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        opacity={0.65}
        vertexColors
        size={0.025}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </Points>
  );
}

export default function ParticleGalaxy() {
  return (
    <Canvas
      // FIX: adjusted camera — lower y and shorter z centres galaxy better in viewport
      camera={{ position: [0, 1.5, 5.5], fov: 65 }}
      gl={{ antialias: false, alpha: true }}
      dpr={[1, 1.5]}
    >
      <Galaxy />
    </Canvas>
  );
}
