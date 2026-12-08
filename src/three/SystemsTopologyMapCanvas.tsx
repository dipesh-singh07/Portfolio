import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Html, Line } from '@react-three/drei';
import * as THREE from 'three';
import { SystemTopologyNode } from '../data/portfolioData';
import { WebGLCapability } from '../hooks/useWebGLCapability';

interface TopologySceneProps {
  nodes: SystemTopologyNode[];
  activeId: string;
  onSelect: (id: string) => void;
  reducedMotion: boolean;
}

function TopologyScene({
  nodes,
  activeId,
  onSelect,
  isMobile,
  reducedMotion,
}: TopologySceneProps & { isMobile: boolean }) {
  const pulseRef = useRef<THREE.Mesh>(null);
  const cameraTarget = useMemo(() => new THREE.Vector3(0, 0, 0), []);
  const activeNode = nodes.find((n) => n.id === activeId) || nodes[0];

  const shortLabels: Record<string, string> = {
    'acid-storage': isMobile ? '01 · ACID' : '01 · ACID DB',
    'api-gateway': isMobile ? '02 · API' : '02 · Gateway',
    'rag-engine': isMobile ? '03 · RAG' : '03 · RAG Engine',
    'react-client': isMobile ? '04 · 3D UI' : '04 · React & 3D',
    'oss-dsa': isMobile ? '05 · OSS' : '05 · OSS & C++',
  };

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();

    if (!reducedMotion) {
      // Smoothly focus isometric camera gently toward active node while keeping all 5 nodes inside frame
      const baseX = isMobile ? 7.2 : 5.5;
      const baseY = isMobile ? 7.1 : 5.4;
      const baseZ = isMobile ? 9.4 : 7.1;
      const goalX = activeNode.position[0] * 0.14 + baseX;
      const goalY = baseY;
      const goalZ = activeNode.position[2] * 0.14 + baseZ;
      state.camera.position.lerp(new THREE.Vector3(goalX, goalY, goalZ), Math.min(1, delta * 2.8));
      cameraTarget.lerp(new THREE.Vector3(activeNode.position[0] * 0.18, 0.15, activeNode.position[2] * 0.18), Math.min(1, delta * 3));
      state.camera.lookAt(cameraTarget);

      if (pulseRef.current) {
        const s = 1 + Math.sin(t * 3.2) * 0.14;
        pulseRef.current.scale.set(s, 1, s);
      }
    }
  });

  // Build unique edges between connected nodes
  const edges = useMemo(() => {
    const pairs: { key: string; from: [number, number, number]; to: [number, number, number]; highlighted: boolean }[] = [];
    const seen = new Set<string>();
    nodes.forEach((a) => {
      a.connectedTo.forEach((targetId) => {
        const key = [a.id, targetId].sort().join('--');
        if (seen.has(key)) return;
        const b = nodes.find((n) => n.id === targetId);
        if (!b) return;
        seen.add(key);
        const highlighted = a.id === activeId || b.id === activeId;
        pairs.push({
          key,
          from: [a.position[0], 0.14, a.position[2]],
          to: [b.position[0], 0.14, b.position[2]],
          highlighted,
        });
      });
    });
    return pairs;
  }, [nodes, activeId]);

  return (
    <>
      <ambientLight intensity={0.85} />
      <directionalLight position={[5, 8, 4]} intensity={1.1} color="#FFF8EE" />
      <directionalLight position={[-4, 4, -5]} intensity={0.4} color="#9C7B52" />

      {/* Isometric Architectural Circuit Grid */}
      <gridHelper args={[14, 18, '#B89B74', '#E2DAC9']} position={[0, 0, 0]} />

      {/* Data-Flow Conduits */}
      {edges.map((e) => (
        <Line
          key={e.key}
          points={[e.from, e.to]}
          color={e.highlighted ? '#242E25' : '#C3B69E'}
          lineWidth={e.highlighted ? 2.6 : 1.1}
          transparent
          opacity={e.highlighted ? 0.95 : 0.65}
        />
      ))}

      {/* Interactive Subsystem Monolith Nodes */}
      {nodes.map((node) => {
        const isActive = node.id === activeId;
        const isNeighbor = activeNode.connectedTo.includes(node.id);
        const height = node.id === 'react-client' ? 0.72 : isActive ? 0.62 : 0.36;

        return (
          <group key={node.id} position={[node.position[0], 0, node.position[2]]}>
            {/* Base Pedestal */}
            <mesh
              position={[0, height / 2, 0]}
              onClick={(e) => {
                e.stopPropagation();
                onSelect(node.id);
              }}
              onPointerOver={() => {
                document.body.style.cursor = 'pointer';
              }}
              onPointerOut={() => {
                document.body.style.cursor = 'auto';
              }}
            >
              <boxGeometry args={[0.92, height, 0.92]} />
              <meshStandardMaterial
                color={isActive ? '#242E25' : isNeighbor ? '#9C7B52' : '#D9D0BE'}
                metalness={0.35}
                roughness={0.45}
              />
            </mesh>

            {/* Active Ring Pulse */}
            {isActive && (
              <mesh ref={pulseRef} position={[0, 0.03, 0]} rotation={[-Math.PI / 2, 0, 0]}>
                <ringGeometry args={[0.72, 0.86, 32]} />
                <meshBasicMaterial color="#242E25" transparent opacity={0.55} />
              </mesh>
            )}

            {/* Floating Spatial Label Pill */}
            <Html position={[0, height + 0.38, 0]} center distanceFactor={9} style={{ pointerEvents: 'none' }}>
              <div
                className={`px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full whitespace-nowrap font-mono text-[9px] sm:text-[10px] tracking-wider border shadow-sm transition-colors ${
                  isActive
                    ? 'bg-[#242E25] text-[#D7E26A] border-[#D7E26A]/60'
                    : isNeighbor
                    ? 'bg-[#F6F3EC] text-[#181C19] border-[#9C7B52]'
                    : 'bg-[#F6F3EC]/90 text-[#686258] border-[#C8BCA5]'
                }`}
              >
                {shortLabels[node.id] || node.title}
              </div>
            </Html>
          </group>
        );
      })}
    </>
  );
}

export default function SystemsTopologyMapCanvas({
  nodes,
  activeId,
  onSelect,
  cap,
  reducedMotion,
}: {
  nodes: SystemTopologyNode[];
  activeId: string;
  onSelect: (id: string) => void;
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
    return (
      <div
        ref={wrapRef}
        className="w-full h-full min-h-[340px] rounded-2xl border border-[#9C7B52]/30 blueprint-grid flex items-center justify-center p-6"
      >
        <div className="text-center space-y-2">
          <div className="micro-kicker text-[#9C7B52]">SYSTEM TOPOLOGY SCHEMATIC</div>
          <p className="text-sm text-[#58534A]">Select any subsystem button to inspect architecture &amp; concurrency proofs.</p>
        </div>
      </div>
    );
  }

  return (
    <div ref={wrapRef} className="w-full h-[360px] sm:h-[460px] lg:h-[520px] rounded-2xl overflow-hidden border border-[#9C7B52]/25 bg-[#F2EDE2]">
      <Canvas
        dpr={cap.dpr}
        frameloop={inView && !reducedMotion ? 'always' : 'demand'}
        camera={{ position: cap.isMobile ? [7.2, 7.1, 9.4] : [5.5, 5.4, 7.1], fov: 36 }}
        gl={{ antialias: true, powerPreference: 'high-performance' }}
      >
        <TopologyScene
          nodes={nodes}
          activeId={activeId}
          onSelect={onSelect}
          isMobile={cap.isMobile}
          reducedMotion={reducedMotion}
        />
      </Canvas>
    </div>
  );
}
