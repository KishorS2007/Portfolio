import React, { useRef, useState, useMemo, useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Html, Instances, Instance } from '@react-three/drei';
import * as THREE from 'three';
import { FaJava, FaReact, FaPython } from 'react-icons/fa';
import { SiSpring, SiMysql } from 'react-icons/si';
import { motion, AnimatePresence } from 'framer-motion';

// --- DATA ---
const TECHNOLOGIES = [
  { id: 'java',   name: 'JAVA',   title: 'Backend Foundation',   color: '#f97316', icon: FaJava,   pos: [0, 2.5, 0],   features: ['Enterprise Development', 'Spring Ecosystem', 'DSA & Problem Solving'] },
  { id: 'spring', name: 'SPRING', title: 'Enterprise Framework', color: '#22c55e', icon: SiSpring, pos: [2.5, 1.0, 0], features: ['Microservices', 'REST APIs', 'Security & JPA'] },
  { id: 'mysql',  name: 'MYSQL',  title: 'Relational Database',  color: '#06b6d4', icon: SiMysql,  pos: [1.8, -1.8, 0],features: ['Schema Design', 'Query Optimization', 'Data Integrity'] },
  { id: 'python', name: 'PYTHON', title: 'Data & Scripting',     color: '#fbbf24', icon: FaPython, pos: [-1.8, -1.8, 0],features: ['Automation', 'Data Processing', 'AI Integrations'] },
  { id: 'react',  name: 'REACT',  title: 'Frontend UI',          color: '#38bdf8', icon: FaReact,  pos: [-2.5, 1.0, 0], features: ['Component Architecture', 'State Management', 'Interactive UX'] },
];

const CONNECTIONS = [
  { from: 'java', to: 'spring' },
  { from: 'spring', to: 'mysql' },
  { from: 'react', to: 'spring' },
  { from: 'python', to: 'mysql' }
];

// --- SHADERS ---
const coreVertexShader = `
  varying vec2 vUv;
  varying vec3 vPosition;
  uniform float uTime;
  void main() {
    vUv = uv;
    vPosition = position;
    // Soft breathing
    float breathe = sin(uTime * 0.5) * 0.05;
    vec3 newPos = position + normal * breathe;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(newPos, 1.0);
  }
`;

const coreFragmentShader = `
  varying vec2 vUv;
  varying vec3 vPosition;
  uniform float uTime;
  void main() {
    float dist = length(vUv - 0.5);
    float rim = smoothstep(0.5, 0.1, dist);
    // Neutral blue/purple/white palette
    vec3 baseColor = vec3(0.6, 0.5, 0.9);
    float breathe = sin(uTime * 0.5) * 0.2 + 0.8;
    gl_FragColor = vec4(baseColor * breathe, rim * 0.5);
  }
`;

const nodeVertexShader = `
  varying vec2 vUv;
  uniform float uHover;
  void main() {
    vUv = uv;
    // Scale up slightly on hover
    float scale = 1.0 + (uHover * 0.15);
    vec3 newPos = position * scale;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(newPos, 1.0);
  }
`;

const nodeFragmentShader = `
  varying vec2 vUv;
  uniform vec3 uColor;
  uniform float uHover;
  void main() {
    float dist = length(vUv - 0.5);
    float rim = smoothstep(0.5, 0.2, dist);
    float intensity = 0.8 + (uHover * 0.4);
    gl_FragColor = vec4(uColor * intensity, rim * (0.6 + uHover * 0.4));
  }
`;

// --- COMPONENTS ---

function EnergyCore() {
  const materialRef = useRef();
  const groupRef = useRef();
  const introRef = useRef(0);
  
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value = t;
    }
    if (groupRef.current) {
      groupRef.current.rotation.y = t * 0.1;
      groupRef.current.rotation.x = t * 0.05;
      
      // Entrance animation
      introRef.current = THREE.MathUtils.lerp(introRef.current, 1, 0.03);
      groupRef.current.scale.setScalar(introRef.current);
    }
  });

  return (
    <group ref={groupRef} scale={0}>
      <mesh>
        <icosahedronGeometry args={[0.7, 4]} />
        <shaderMaterial
          ref={materialRef}
          vertexShader={coreVertexShader}
          fragmentShader={coreFragmentShader}
          uniforms={{ uTime: { value: 0 } }}
          transparent
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}

function OrbitingNode({ data, index, hoveredId, setHoveredId, registerPos }) {
  const groupRef = useRef();
  const materialRef = useRef();
  const hoverFactor = useRef(0);
  const introRef = useRef(0);
  
  const isHovered = hoveredId === data.id;
  const delay = index * 0.2 + 0.5; // Staggered entrance after core

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    
    // Slow drifting offset (organic) - no fast orbiting
    const driftX = Math.sin(t * 0.4 + index * 2.0) * 0.2;
    const driftY = Math.cos(t * 0.3 + index * 1.5) * 0.2;
    
    if (groupRef.current) {
      groupRef.current.position.set(data.pos[0] + driftX, data.pos[1] + driftY, data.pos[2]);
      registerPos(data.id, groupRef.current.position);

      // Entrance animation
      if (t > delay) {
        introRef.current = THREE.MathUtils.lerp(introRef.current, 1, 0.05);
        groupRef.current.scale.setScalar(introRef.current);
      }
    }

    // Hover lerp
    hoverFactor.current = THREE.MathUtils.lerp(hoverFactor.current, isHovered ? 1 : 0, 0.1);
    if (materialRef.current) {
      materialRef.current.uniforms.uHover.value = hoverFactor.current;
    }
  });

  const Icon = data.icon;

  return (
    <group ref={groupRef} scale={0}>
      <mesh 
        onPointerOver={(e) => { e.stopPropagation(); setHoveredId(data.id); }}
        onPointerOut={(e) => { e.stopPropagation(); setHoveredId(null); }}
        visible={false}
      >
        <sphereGeometry args={[1.2, 16, 16]} />
        <meshBasicMaterial />
      </mesh>
      
      <mesh>
        <sphereGeometry args={[0.5, 32, 32]} />
        <shaderMaterial
          ref={materialRef}
          vertexShader={nodeVertexShader}
          fragmentShader={nodeFragmentShader}
          uniforms={{
            uColor: { value: new THREE.Color(data.color) },
            uHover: { value: 0 }
          }}
          transparent
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      <Html transform center distanceFactor={15} zIndexRange={[100, 0]} pointerEvents="none">
        <div style={{ color: data.color, fontSize: '1.4rem', filter: `drop-shadow(0 0 10px ${data.color}80)` }}>
          <Icon />
        </div>
      </Html>
    </group>
  );
}

function DynamicNativeLine({ p1, p2, color, opacity }) {
  const geoRef = useRef();
  const positions = useMemo(() => new Float32Array(6), []);
  
  useFrame(() => {
    if (geoRef.current && p1 && p2) {
      const arr = geoRef.current.attributes.position.array;
      arr[0] = p1.x; arr[1] = p1.y; arr[2] = p1.z;
      arr[3] = p2.x; arr[4] = p2.y; arr[5] = p2.z;
      geoRef.current.attributes.position.needsUpdate = true;
    }
  });

  return (
    <line>
      <bufferGeometry ref={geoRef}>
        <bufferAttribute attach="attributes-position" count={2} array={positions} itemSize={3} />
      </bufferGeometry>
      <lineBasicMaterial color={color} transparent opacity={opacity} depthWrite={false} />
    </line>
  );
}

function DataPacket({ p1, p2, startTime }) {
  const meshRef = useRef();
  
  useFrame(({ clock }) => {
    if (!meshRef.current || !p1 || !p2) return;
    const progress = (clock.getElapsedTime() - startTime) / 1.0; // 1 second travel time
    if (progress >= 0 && progress <= 1) {
       meshRef.current.position.lerpVectors(p1, p2, progress);
       meshRef.current.visible = true;
       // Pulse scale based on journey
       meshRef.current.scale.setScalar(Math.sin(progress * Math.PI));
    } else {
       meshRef.current.visible = false;
    }
  });

  return (
    <mesh ref={meshRef} visible={false}>
      <sphereGeometry args={[0.08, 16, 16]} />
      <meshBasicMaterial color="#ffffff" transparent opacity={0.9} />
    </mesh>
  );
}

function OptimizedEnergyNetwork({ nodePositionsRef, hoveredId }) {
  const [pulses, setPulses] = useState([]);
  const { clock } = useThree();
  
  useEffect(() => {
    const interval = setInterval(() => {
      const conn = CONNECTIONS[Math.floor(Math.random() * CONNECTIONS.length)];
      const pulseId = `${conn.from}-${conn.to}-${Date.now()}`;
      
      setPulses(prev => [...prev.slice(-4), { id: pulseId, from: conn.from, to: conn.to, startTime: clock.getElapsedTime() }]);
    }, 2000);
    return () => clearInterval(interval);
  }, [clock]);

  return (
    <group>
      {CONNECTIONS.map((conn) => {
        const isHoverRelated = hoveredId === conn.from || hoveredId === conn.to;
        
        // Base subtle opacity. Illuminates on hover.
        const opacity = Math.max(0.05, isHoverRelated ? 0.6 : 0);
        const color = isHoverRelated ? '#ffffff' : '#4b5563';

        const p1 = nodePositionsRef.current[conn.from];
        const p2 = nodePositionsRef.current[conn.to];

        return (
          <DynamicNativeLine
            key={`${conn.from}-${conn.to}`}
            p1={p1}
            p2={p2}
            color={color}
            opacity={opacity}
          />
        );
      })}
      
      {/* Travelling Data Packets */}
      {pulses.map((pulse) => {
        const p1 = nodePositionsRef.current[pulse.from];
        const p2 = nodePositionsRef.current[pulse.to];
        return (
          <DataPacket 
            key={pulse.id} 
            p1={p1} 
            p2={p2} 
            startTime={pulse.startTime} 
          />
        );
      })}
    </group>
  );
}

function BackgroundParticles() {
  const count = 100;
  const meshRef = useRef();
  
  const particles = useMemo(() => {
    const temp = [];
    for (let i = 0; i < count; i++) {
      temp.push({
        position: new THREE.Vector3((Math.random() - 0.5) * 15, (Math.random() - 0.5) * 15, (Math.random() - 0.5) * 8 - 4),
        speed: Math.random() * 0.1 + 0.05,
        phase: Math.random() * Math.PI * 2
      });
    }
    return temp;
  }, []);

  const dummy = useMemo(() => new THREE.Object3D(), []);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    particles.forEach((p, i) => {
      dummy.position.copy(p.position);
      dummy.position.y += Math.sin(t * p.speed + p.phase) * 0.3;
      dummy.position.x += Math.cos(t * p.speed * 0.8 + p.phase) * 0.2;
      dummy.updateMatrix();
      meshRef.current.setMatrixAt(i, dummy.matrix);
    });
    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <Instances ref={meshRef} args={[null, null, count]}>
      <sphereGeometry args={[0.015, 4, 4]} />
      <meshBasicMaterial color="#a78bfa" transparent opacity={0.2} depthWrite={false} />
      {particles.map((_, i) => (
        <Instance key={i} />
      ))}
    </Instances>
  );
}

function HoverCard({ hoveredId }) {
  const activeTech = TECHNOLOGIES.find(t => t.id === hoveredId);

  let Icon = null;
  if (activeTech) {
    Icon = activeTech.icon;
  }

  return (
    <AnimatePresence>
      {activeTech && (
        <motion.div
          initial={{ opacity: 0, y: 15, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 15, scale: 0.95 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          className="absolute top-8 right-8 lg:top-auto lg:bottom-12 lg:right-12 z-50 rounded-2xl p-6 min-w-[300px] border"
          style={{
            background: 'rgba(10, 10, 15, 0.7)',
            backdropFilter: 'blur(20px)',
            borderColor: `${activeTech.color}30`,
            boxShadow: `0 25px 50px -12px rgba(0,0,0,0.5), 0 0 30px -10px ${activeTech.color}20`
          }}
        >
          <div className="flex items-center gap-4 mb-5 border-b border-white/5 pb-4">
            <div 
              className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
              style={{ background: `${activeTech.color}15`, color: activeTech.color }}
            >
              {Icon && <Icon />}
            </div>
            <div>
              <h3 className="text-xl font-bold tracking-wide text-white">
                {activeTech.name}
              </h3>
              <p className="text-xs text-slate-400 font-semibold uppercase tracking-widest mt-0.5">
                {activeTech.title}
              </p>
            </div>
          </div>
          
          <ul className="space-y-3">
            {activeTech.features.map((feat, i) => (
              <li key={i} className="text-sm text-slate-300 flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0" style={{ backgroundColor: activeTech.color }} />
                <span className="leading-relaxed">{feat}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function SceneContent({ hoveredId, setHoveredId }) {
  const nodePositionsRef = useRef({});
  const [mounted, setMounted] = useState(false);

  const registerPos = (id, vec) => {
    nodePositionsRef.current[id] = vec;
    if (Object.keys(nodePositionsRef.current).length === TECHNOLOGIES.length && !mounted) {
      setMounted(true);
    }
  };

  return (
    <group>
      {TECHNOLOGIES.map((tech, i) => (
        <OrbitingNode 
          key={tech.id} 
          data={tech} 
          index={i} 
          hoveredId={hoveredId} 
          setHoveredId={setHoveredId} 
          registerPos={registerPos} 
        />
      ))}
      {mounted && <OptimizedEnergyNetwork nodePositionsRef={nodePositionsRef} hoveredId={hoveredId} />}
    </group>
  );
}

export default function TechnologyConstellation() {
  const [hoveredId, setHoveredId] = useState(null);

  return (
    <div className="relative w-full h-full">
      <Canvas camera={{ position: [0, 0, 8], fov: 60 }}>
        <BackgroundParticles />
        <EnergyCore />
        <SceneContent hoveredId={hoveredId} setHoveredId={setHoveredId} />
      </Canvas>
      <HoverCard hoveredId={hoveredId} />
    </div>
  );
}
