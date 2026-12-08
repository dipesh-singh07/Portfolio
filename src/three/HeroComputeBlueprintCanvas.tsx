import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { scrollState } from '../state/scrollStore';
import { WebGLCapability } from '../hooks/useWebGLCapability';

const VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vWorldPos;
  void main() {
    vUv = uv;
    vNormal = normalize(normalMatrix * normal);
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  precision highp float;
  uniform float uTime;
  uniform float uMorph;
  uniform vec2 uPointer;
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vWorldPos;

  void main() {
    vec3 viewDir = normalize(cameraPosition - vWorldPos);
    float fresnel = pow(1.0 - max(dot(normalize(vNormal), viewDir), 0.0), 2.6);

    // Architectural blueprint grid lines across the glass core
    float gx = abs(fract(vUv.x * 8.0) - 0.5);
    float gy = abs(fract(vUv.y * 12.0) - 0.5);
    float wire = 1.0 - smoothstep(0.0, 0.045, min(gx, gy));

    // Flowing vertical data-bus pulse
    float pulse = sin(vWorldPos.y * 2.8 - uTime * 2.1) * 0.5 + 0.5;
    pulse = pow(pulse, 4.0);

    vec3 obsidian = vec3(0.055, 0.070, 0.085);
    vec3 bronze = vec3(0.784, 0.635, 0.478);
    vec3 lime = vec3(0.843, 0.886, 0.415);

    vec3 wireCol = bronze * (wire * 0.72 + 0.14);
    vec3 litCol = mix(obsidian, bronze * 0.88, fresnel * 0.75 + 0.12);
    litCol += bronze * wire * 0.25;
    litCol += mix(bronze, lime, 0.35) * pulse * 0.28;
    litCol += bronze * smoothstep(0.55, 0.0, length(vUv - 0.5 - uPointer * 0.15)) * 0.16;

    vec3 finalCol = mix(wireCol, litCol, clamp(uMorph, 0.0, 1.0));
    float alpha = mix(0.28 + wire * 0.55, 0.86, uMorph);
    gl_FragColor = vec4(finalCol, alpha);
  }
`;

function ComputeMonolithScene({ isMobile, reducedMotion }: { isMobile: boolean; reducedMotion: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const coreMatRef = useRef<THREE.ShaderMaterial>(null);
  const particlesRef = useRef<THREE.Points>(null);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uMorph: { value: reducedMotion ? 1 : 0 },
      uPointer: { value: new THREE.Vector2(0, 0) },
    }),
    [reducedMotion]
  );

  const particlePositions = useMemo(() => {
    const count = isMobile ? 45 : 110;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 6;
      const radius = 1.9 + (i % 7) * 0.36;
      arr[i * 3] = Math.cos(angle) * radius;
      arr[i * 3 + 1] = ((i % 15) - 7) * 0.32;
      arr[i * 3 + 2] = Math.sin(angle) * radius;
    }
    return arr;
  }, [isMobile]);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (coreMatRef.current) {
      coreMatRef.current.uniforms.uTime.value = t;
      const targetMorph = reducedMotion ? 1 : Math.max(scrollState.preloaderMorph, 0.25 + scrollState.heroExitProgress * 0.75);
      coreMatRef.current.uniforms.uMorph.value = THREE.MathUtils.lerp(
        coreMatRef.current.uniforms.uMorph.value,
        targetMorph,
        Math.min(1, delta * 3.2)
      );
      coreMatRef.current.uniforms.uPointer.value.set(scrollState.pointerX, scrollState.pointerY);
    }

    if (groupRef.current && !reducedMotion) {
      const targetRotY = scrollState.pointerX * 0.28 + scrollState.heroExitProgress * 0.45 + t * 0.06;
      const targetRotX = -scrollState.pointerY * 0.14 + scrollState.heroExitProgress * 0.18;
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetRotY, Math.min(1, delta * 3.5));
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetRotX, Math.min(1, delta * 3.5));
    }

    if (particlesRef.current && !reducedMotion) {
      particlesRef.current.rotation.y = t * 0.04;
    }

    // Subtle scroll-driven camera dolly
    if (!reducedMotion) {
      const goalZ = 6.2 - scrollState.heroExitProgress * 1.4;
      const goalY = 0.7 + scrollState.heroExitProgress * 0.9;
      state.camera.position.z = THREE.MathUtils.lerp(state.camera.position.z, goalZ, Math.min(1, delta * 3));
      state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, goalY, Math.min(1, delta * 3));
      state.camera.lookAt(0, 0.05, 0);
    }
  });

  return (
    <>
      <ambientLight intensity={0.45} />
      <directionalLight position={[4, 6, 5]} intensity={1.35} color="#C8A27A" />
      <pointLight position={[-4, -2, 3]} intensity={0.8} color="#D7E26A" />

      <group
        ref={groupRef}
        position={[isMobile ? 0 : 1.18, isMobile ? 0.35 : 0.12, isMobile ? -1.1 : 0]}
        scale={isMobile ? 0.72 : 1}
      >
        {/* Central Shader Monolith Core */}
        <mesh>
          <boxGeometry args={[1.45, 2.75, 1.45]} />
          <shaderMaterial
            ref={coreMatRef}
            vertexShader={VERTEX_SHADER}
            fragmentShader={FRAGMENT_SHADER}
            uniforms={uniforms}
            transparent
          />
        </mesh>

        {/* Outer Blueprint Wireframe Cage */}
        <mesh>
          <boxGeometry args={[1.95, 3.1, 1.95]} />
          <meshBasicMaterial color="#C8A27A" wireframe transparent opacity={0.28} />
        </mesh>

        {/* Three Stacked Architectural Compute Blades (Storage / API / RAG) */}
        {[-0.85, 0, 0.85].map((y, idx) => (
          <group key={y} position={[0, y, 0]}>
            <mesh>
              <boxGeometry args={[2.55 - idx * 0.16, 0.12, 2.15 - idx * 0.14]} />
              <meshStandardMaterial
                color={idx === 2 ? '#242E25' : '#14191D'}
                metalness={0.72}
                roughness={0.32}
                transparent
                opacity={0.92}
              />
            </mesh>
            <mesh>
              <boxGeometry args={[2.58 - idx * 0.16, 0.13, 2.18 - idx * 0.14]} />
              <meshBasicMaterial color={idx === 2 ? '#D7E26A' : '#C8A27A'} wireframe transparent opacity={0.42} />
            </mesh>
          </group>
        ))}

        {/* Orbiting Telemetry Particles */}
        <points ref={particlesRef}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              count={particlePositions.length / 3}
              array={particlePositions}
              itemSize={3}
            />
          </bufferGeometry>
          <pointsMaterial size={0.045} color="#C8A27A" transparent opacity={0.7} sizeAttenuation />
        </points>
      </group>

      {/* Architectural Horizon Schematic Grid */}
      <gridHelper args={[24, 28, '#9C7B52', '#262C2B']} position={[0, -1.85, 0]} />
    </>
  );
}

export default function HeroComputeBlueprintCanvas({
  cap,
  reducedMotion,
}: {
  cap: WebGLCapability;
  reducedMotion: boolean;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: '250px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  if (!cap.supported) {
    return (
      <div
        ref={wrapRef}
        className="absolute inset-0 pointer-events-none blueprint-grid opacity-45"
        aria-hidden="true"
      />
    );
  }

  return (
    <div ref={wrapRef} className="absolute inset-0 pointer-events-none" aria-hidden="true">
      <Canvas
        dpr={cap.dpr}
        frameloop={inView && !reducedMotion ? 'always' : 'demand'}
        camera={{ position: [0, 0.7, 6.2], fov: 42 }}
        gl={{ antialias: !cap.isMobile, powerPreference: 'high-performance', alpha: true }}
      >
        <ComputeMonolithScene isMobile={cap.isMobile} reducedMotion={reducedMotion} />
      </Canvas>
    </div>
  );
}
