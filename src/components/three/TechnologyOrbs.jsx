import React, { useRef, useState, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Html, Float } from '@react-three/drei';
import * as THREE from 'three';
import { SiSpring, SiLeetcode, SiMysql } from 'react-icons/si';
import { FaJava, FaReact, FaPython } from 'react-icons/fa';

export const orbVertexShader = `
  varying vec2 vUv;
  varying vec3 vPosition;
  uniform float uTime;
  uniform float uPulse;

  // Classic Perlin 3D Noise 
  vec4 permute(vec4 x){return mod(((x*34.0)+1.0)*x, 289.0);}
  vec4 taylorInvSqrt(vec4 r){return 1.79284291400159 - 0.85373472095314 * r;}
  vec3 fade(vec3 t) {return t*t*t*(t*(t*6.0-15.0)+10.0);}

  float cnoise(vec3 P){
    vec3 Pi0 = floor(P);
    vec3 Pi1 = Pi0 + vec3(1.0);
    Pi0 = mod(Pi0, 289.0);
    Pi1 = mod(Pi1, 289.0);
    vec3 Pf0 = fract(P);
    vec3 Pf1 = Pf0 - vec3(1.0);
    vec4 ix = vec4(Pi0.x, Pi1.x, Pi0.x, Pi1.x);
    vec4 iy = vec4(Pi0.yy, Pi1.yy);
    vec4 iz0 = Pi0.zzzz;
    vec4 iz1 = Pi1.zzzz;

    vec4 ixy = permute(permute(ix) + iy);
    vec4 ixy0 = permute(ixy + iz0);
    vec4 ixy1 = permute(ixy + iz1);

    vec4 gx0 = ixy0 / 7.0;
    vec4 gy0 = fract(floor(gx0) / 7.0) - 0.5;
    gx0 = fract(gx0);
    vec4 gz0 = vec4(0.5) - abs(gx0) - abs(gy0);
    vec4 sz0 = step(gz0, vec4(0.0));
    gx0 -= sz0 * (step(0.0, gx0) - 0.5);
    gy0 -= sz0 * (step(0.0, gy0) - 0.5);

    vec4 gx1 = ixy1 / 7.0;
    vec4 gy1 = fract(floor(gx1) / 7.0) - 0.5;
    gx1 = fract(gx1);
    vec4 gz1 = vec4(0.5) - abs(gx1) - abs(gy1);
    vec4 sz1 = step(gz1, vec4(0.0));
    gx1 -= sz1 * (step(0.0, gx1) - 0.5);
    gy1 -= sz1 * (step(0.0, gy1) - 0.5);

    vec3 g000 = vec3(gx0.x,gy0.x,gz0.x);
    vec3 g100 = vec3(gx0.y,gy0.y,gz0.y);
    vec3 g010 = vec3(gx0.z,gy0.z,gz0.z);
    vec3 g110 = vec3(gx0.w,gy0.w,gz0.w);
    vec3 g001 = vec3(gx1.x,gy1.x,gz1.x);
    vec3 g101 = vec3(gx1.y,gy1.y,gz1.y);
    vec3 g011 = vec3(gx1.z,gy1.z,gz1.z);
    vec3 g111 = vec3(gx1.w,gy1.w,gz1.w);

    vec4 norm0 = taylorInvSqrt(vec4(dot(g000, g000), dot(g010, g010), dot(g100, g100), dot(g110, g110)));
    g000 *= norm0.x;
    g010 *= norm0.y;
    g100 *= norm0.z;
    g110 *= norm0.w;
    vec4 norm1 = taylorInvSqrt(vec4(dot(g001, g001), dot(g011, g011), dot(g101, g101), dot(g111, g111)));
    g001 *= norm1.x;
    g011 *= norm1.y;
    g101 *= norm1.z;
    g111 *= norm1.w;

    float n000 = dot(g000, Pf0);
    float n100 = dot(g100, vec3(Pf1.x, Pf0.yz));
    float n010 = dot(g010, vec3(Pf0.x, Pf1.y, Pf0.z));
    float n110 = dot(g110, vec3(Pf1.xy, Pf0.z));
    float n001 = dot(g001, vec3(Pf0.xy, Pf1.z));
    float n101 = dot(g101, vec3(Pf1.x, Pf0.y, Pf1.z));
    float n011 = dot(g011, vec3(Pf0.x, Pf1.yz));
    float n111 = dot(g111, Pf1);

    vec3 fade_xyz = fade(Pf0);
    vec4 n_z = mix(vec4(n000, n100, n010, n110), vec4(n001, n101, n011, n111), fade_xyz.z);
    vec2 n_yz = mix(n_z.xy, n_z.zw, fade_xyz.y);
    float n_xyz = mix(n_yz.x, n_yz.y, fade_xyz.x); 
    return 2.2 * n_xyz;
  }

  void main() {
    vUv = uv;
    vPosition = position;

    float noise = cnoise(position * 3.0 + uTime * 0.5) * 0.1;
    float pulseExpansion = uPulse * 0.15;
    float baseScale = 1.15;
    
    vec3 newPos = position + normal * (noise + pulseExpansion);
    newPos *= baseScale;

    gl_Position = projectionMatrix * modelViewMatrix * vec4(newPos, 1.0);
  }
`;

export const orbFragmentShader = `
  varying vec2 vUv;
  varying vec3 vPosition;
  uniform vec3 uColor;
  uniform float uTime;
  uniform float uPulse;
  
  void main() {
    float breathing = sin(uTime * 2.0) * 0.5 + 0.5;
    float dist = length(vUv - 0.5);
    float rim = smoothstep(0.5, 0.2, dist);
    float intensity = 0.8 + (breathing * 0.2) + (uPulse * 0.5);
    vec3 finalColor = uColor * intensity * rim;
    gl_FragColor = vec4(finalColor, rim * 0.7 + uPulse);
  }
`;

const ORBS_CONFIG = [
  { id: 'java',     Icon: FaJava,     top: 0.27, left: 0.16, color: new THREE.Color('#f97316'), type: 'plasma',    delay: 0 },
  { id: 'spring',   Icon: SiSpring,   top: 0.25, left: 0.84, color: new THREE.Color('#22c55e'), type: 'organic',   delay: 0.5 },
  { id: 'react',    Icon: FaReact,    top: 0.55, left: 0.12, color: new THREE.Color('#38bdf8'), type: 'atomic',    delay: 0.8 },
  { id: 'python',   Icon: FaPython,   top: 0.53, left: 0.88, color: new THREE.Color('#a78bfa'), type: 'quantum',   delay: 1.2 },
  { id: 'leetcode', Icon: SiLeetcode, top: 0.80, left: 0.18, color: new THREE.Color('#fbbf24'), type: 'fragments', delay: 1.0 },
  { id: 'mysql',    Icon: SiMysql,    top: 0.80, left: 0.82, color: new THREE.Color('#06b6d4'), type: 'stream',    delay: 1.5 },
];

export function TechOrb({ data, viewport, positionOverride, baseScale = 1 }) {
  const { Icon, iconUrl, color, delay = 0 } = data;
  const materialRef = useRef();
  const [hovered, setHovered] = useState(false);
  const pulseFactor = useRef(0);

  const position = positionOverride || (viewport ? [
    (data.left - 0.5) * viewport.width,
    -(data.top - 0.5) * viewport.height,
    0
  ] : [0, 0, 0]);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uColor: { value: color },
      uPulse: { value: 0 },
    }),
    [color]
  );

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime() + delay * 10;
    const targetPulse = hovered ? 1.0 : 0.0;
    pulseFactor.current = THREE.MathUtils.lerp(pulseFactor.current, targetPulse, 0.03);

    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value = t;
      materialRef.current.uniforms.uPulse.value = pulseFactor.current;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1} position={position}>
      <group
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
        style={{ cursor: 'pointer' }}
      >
        <mesh visible={false}>
          <sphereGeometry args={[1.5 * baseScale, 8, 8]} />
          <meshBasicMaterial />
        </mesh>

        <mesh scale={baseScale}>
          <sphereGeometry args={[0.8, 64, 64]} />
          <shaderMaterial
            ref={materialRef}
            vertexShader={orbVertexShader}
            fragmentShader={orbFragmentShader}
            uniforms={uniforms}
            transparent
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </mesh>

        <Html transform center distanceFactor={15} zIndexRange={[100, 0]} pointerEvents="none">
          <div 
            className="flex items-center justify-center pointer-events-none transition-transform duration-300"
            style={{ 
              color: `#${color.getHexString()}`, 
              fontSize: `${2 * baseScale}rem`,
              filter: `drop-shadow(0 0 10px #${color.getHexString()}80)`,
              transform: 'scale(1.2)',
            }}
          >
            {iconUrl ? (
              <img src={iconUrl} alt="Tech" style={{ width: `${2.5 * baseScale}rem`, height: `${2.5 * baseScale}rem`, objectFit: 'contain' }} />
            ) : (
              <Icon />
            )}
          </div>
        </Html>
      </group>
    </Float>
  );
}

function OrbsScene() {
  const { viewport } = useThree();

  return (
    <>
      <ambientLight intensity={0.5} />
      {ORBS_CONFIG.map((data) => (
        <TechOrb key={data.id} data={data} viewport={viewport} />
      ))}
    </>
  );
}

export default function TechnologyOrbs() {
  return (
    <div className="absolute inset-0 pointer-events-none z-0">
      <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 10], fov: 50 }}>
        <OrbsScene />
      </Canvas>
    </div>
  );
}
