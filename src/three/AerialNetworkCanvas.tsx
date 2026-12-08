import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { WebGLCapability } from '../hooks/useWebGLCapability';

const MIST_VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const MIST_FRAG = /* glsl */ `
  precision highp float;
  uniform float uTime;
  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p *= 2.04;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 q = vUv * 2.4 + vec2(uTime * 0.045, -uTime * 0.025);
    float n = fbm(q + fbm(q * 1.3));
    float vignette = smoothstep(0.95, 0.18, length(vUv - 0.5));
    float alpha = smoothstep(0.35, 0.85, n) * 0.36 * vignette;
    vec3 mistColor = mix(vec3(0.78, 0.64, 0.48), vec3(0.95, 0.94, 0.90), n);
    gl_FragColor = vec4(mistColor, alpha);
  }
`;

function AerialScene({ reducedMotion }: { reducedMotion: boolean }) {
  const mistMatRef = useRef<THREE.ShaderMaterial>(null);
  const gridGroupRef = useRef<THREE.Group>(null);
  const uniforms = useMemo(() => ({ uTime: { value: 0 } }), []);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (mistMatRef.current) {
      mistMatRef.current.uniforms.uTime.value = t;
    }
    if (gridGroupRef.current && !reducedMotion) {
      gridGroupRef.current.rotation.z = Math.sin(t * 0.14) * 0.04;
      gridGroupRef.current.position.y = Math.sin(t * 0.25) * 0.08;
    }
    void delta;
  });

  const pillars = useMemo(() => {
    const list: [number, number, number][] = [];
    for (let x = -3; x <= 3; x += 1.5) {
      for (let z = -2; z <= 2; z += 1.5) {
        const h = 0.3 + ((Math.abs(x * 3 + z * 5) % 4) * 0.22);
        list.push([x, h, z]);
      }
    }
    return list;
  }, []);

  return (
    <>
      <ambientLight intensity={0.6} />
      <directionalLight position={[4, 10, 4]} intensity={1.1} color="#C8A27A" />

      <group ref={gridGroupRef} rotation={[Math.PI / 2.35, 0, 0]}>
        <gridHelper args={[16, 20, '#C8A27A', '#26323D']} />
        {pillars.map(([x, h, z], i) => (
          <mesh key={i} position={[x, h / 2, z]}>
            <boxGeometry args={[0.55, h, 0.55]} />
            <meshStandardMaterial color="#18222B" metalness={0.5} roughness={0.35} />
          </mesh>
        ))}
      </group>

      {/* Drifting Volumetric Mist Layer */}
      <mesh position={[0, 0, 2.2]}>
        <planeGeometry args={[12, 7]} />
        <shaderMaterial
          ref={mistMatRef}
          vertexShader={MIST_VERT}
          fragmentShader={MIST_FRAG}
          uniforms={uniforms}
          transparent
          depthWrite={false}
        />
      </mesh>
    </>
  );
}

export default function AerialNetworkCanvas({
  cap,
  reducedMotion,
}: {
  cap: WebGLCapability;
  reducedMotion: boolean;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: '250px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  if (!cap.supported) {
    return <div ref={wrapRef} className="absolute inset-0 blueprint-grid opacity-30 pointer-events-none" />;
  }

  return (
    <div ref={wrapRef} className="absolute inset-0 pointer-events-none" aria-hidden="true">
      <Canvas
        dpr={cap.dpr}
        frameloop={inView && !reducedMotion ? 'always' : 'demand'}
        camera={{ position: [0, 0, 5.2], fov: 44 }}
        gl={{ antialias: false, powerPreference: 'high-performance', alpha: true }}
      >
        <AerialScene reducedMotion={reducedMotion} />
      </Canvas>
    </div>
  );
}
