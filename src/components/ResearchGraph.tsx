"use client";

import React, { useRef, useState, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";

export interface PaperNode {
  id: string;
  title: string;
  conference: string;
  citations: number;
  year: number;
  position: [number, number, number];
  connections: string[];
  abstract: string;
}

export const PAPERS: PaperNode[] = [
  {
    id: "paper-1",
    title: "Continuous Neural Operators for 4D Latent Manifolds",
    conference: "NeurIPS 2025 (Oral)",
    citations: 342,
    year: 2025,
    position: [0, 1.2, 0],
    connections: ["paper-2", "paper-3", "paper-4"],
    abstract: "Proposing a continuous-time operator mapping high-dimensional tensor trajectories onto smooth Riemannian manifolds with O(1) memory overhead.",
  },
  {
    id: "paper-2",
    title: "GPGPU Ping-Pong Dynamics for Real-Time Neural Fields",
    conference: "ICLR 2025",
    citations: 189,
    year: 2025,
    position: [-2.2, 0.2, 1.0],
    connections: ["paper-1", "paper-5"],
    abstract: "Hardware-aware double-buffered frame buffer shaders enabling sub-millisecond particle velocity integration for complex neural dynamic systems.",
  },
  {
    id: "paper-3",
    title: "Sub-Quadratic Multi-Head Attention via Hyperbolic Projections",
    conference: "ICML 2024",
    citations: 512,
    year: 2024,
    position: [2.0, -0.8, -1.2],
    connections: ["paper-1", "paper-4"],
    abstract: "Leveraging Poincare disk projections to achieve O(N log N) sequence length scaling without sacrificing contextual fidelity.",
  },
  {
    id: "paper-4",
    title: "Edge-Inference Quantization for Transformer Attention Kernels",
    conference: "CVPR 2024",
    citations: 276,
    year: 2024,
    position: [1.2, 1.8, -0.8],
    connections: ["paper-1", "paper-3"],
    abstract: "FP4 tensor quantization techniques designed specifically for mobile and WebGPU edge runtime environments.",
  },
  {
    id: "paper-5",
    title: "Attractor Dynamics in Generative Latent Spaces",
    conference: "AAAI 2024",
    citations: 145,
    year: 2024,
    position: [-1.8, -1.5, -0.5],
    connections: ["paper-2"],
    abstract: "Modeling diffusion denoising trajectories as non-linear attractor systems to accelerate sampling steps by 5x.",
  },
];

// Connection Filament Component using Bezier Curve
function ConnectionLine({ start, end }: { start: [number, number, number]; end: [number, number, number] }) {
  const lineMesh = useMemo(() => {
    const p1 = new THREE.Vector3(...start);
    const p2 = new THREE.Vector3(...end);

    // Control point for smooth curved connection
    const mid = p1.clone().add(p2).multiplyScalar(0.5);
    mid.z += 0.8;

    const curve = new THREE.QuadraticBezierCurve3(p1, mid, p2);
    const points = curve.getPoints(24);
    const geometry = new THREE.BufferGeometry().setFromPoints(points);
    const material = new THREE.LineBasicMaterial({
      color: "#00f5d4",
      transparent: true,
      opacity: 0.35,
    });

    return new THREE.Line(geometry, material);
  }, [start, end]);

  return <primitive object={lineMesh} />;
}


export function ResearchGraph({ onSelectPaper }: { onSelectPaper: (paper: PaperNode) => void }) {
  const groupRef = useRef<THREE.Group>(null);
  const [activeNodeId, setActiveNodeId] = useState<string | null>(null);

  useFrame((state) => {
    if (groupRef.current) {
      // Slow orbital rotation of galaxy cluster
      groupRef.current.rotation.y = state.clock.getElapsedTime() * 0.05;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Node connections */}
      {PAPERS.map((paper) =>
        paper.connections.map((targetId) => {
          const targetNode = PAPERS.find((p) => p.id === targetId);
          if (!targetNode || paper.id > targetId) return null; // Avoid duplicate lines
          return (
            <ConnectionLine
              key={`${paper.id}-${targetId}`}
              start={paper.position}
              end={targetNode.position}
            />
          );
        })
      )}

      {/* Nodes */}
      {PAPERS.map((paper) => {
        const isActive = activeNodeId === paper.id;
        return (
          <group key={paper.id} position={paper.position}>
            {/* Glowing sphere node */}
            <mesh
              onClick={(e) => {
                e.stopPropagation();
                setActiveNodeId(paper.id);
                onSelectPaper(paper);
              }}
              onPointerOver={(e) => {
                e.stopPropagation();
                document.body.style.cursor = "pointer";
              }}
              onPointerOut={() => {
                document.body.style.cursor = "default";
              }}
            >
              <sphereGeometry args={[0.18, 32, 32]} />
              <meshStandardMaterial
                color={isActive ? "#ffb703" : "#00f5d4"}
                emissive={isActive ? "#ffb703" : "#7928ca"}
                emissiveIntensity={isActive ? 2.5 : 1.2}
                roughness={0.2}
              />
            </mesh>

            {/* Orbiting ring */}
            <mesh rotation-x={Math.PI / 3}>
              <torusGeometry args={[0.3, 0.015, 16, 64]} />
              <meshBasicMaterial color="#00f5d4" transparent opacity={0.4} />
            </mesh>

            {/* Holographic Label */}
            <Html
              distanceFactor={8}
              position={[0, 0.35, 0]}
              className="pointer-events-none select-none text-center whitespace-nowrap"
            >
              <div className="hud-glass px-2.5 py-1 rounded text-[10px] font-mono border border-[#00f5d4]/30 text-white shadow-lg">
                <span className="text-[#00f5d4] font-bold">{paper.conference}</span>
                <div className="text-[11px] font-display font-semibold max-w-[180px] truncate">
                  {paper.title}
                </div>
                <span className="text-slate-400 text-[9px]">{paper.citations} Citations</span>
              </div>
            </Html>
          </group>
        );
      })}
    </group>
  );
}
