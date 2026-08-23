"use client";

import React, { useRef, useState, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { Text, Html } from "@react-three/drei";
import * as THREE from "three";

export interface ProjectData {
  id: string;
  title: string;
  category: string;
  metrics: string;
  description: string;
  tags: string[];
  paperLink?: string;
  codeLink?: string;
}

export const PROJECTS: ProjectData[] = [
  {
    id: "hyper-diffusion",
    title: "LatentFlow-3D: Volumetric Diffusion Engine",
    category: "Neural Fields & Generative AI",
    metrics: "120 FPS // 1.2B Parameters",
    description: "Real-time GPGPU neural radiance field synthesizer with 4D spatio-temporal latent trajectory planning.",
    tags: ["WebGPU", "CUDA", "NeRF", "PyTorch"],
  },
  {
    id: "attention-mesh",
    title: "TensorMatrix: Sparse 100k Context Engine",
    category: "Transformer Systems Architecture",
    metrics: "4.2x Speedup // 82% Memory Reduction",
    description: "FlashAttention-3 kernels optimized for sub-millisecond edge token processing and graph compilation.",
    tags: ["Triton", "C++20", "LLM Inference", "vLLM"],
  },
  {
    id: "quantum-manifold",
    title: "GeomEmbed: Hyperbolic Manifold Mapping",
    category: "Geometric Deep Learning",
    metrics: "99.4% Precision @ Top-5",
    description: "Riemannian metric learning framework for multi-modal embedding space alignment in non-Euclidean manifolds.",
    tags: ["Differential Geometry", "Graph Neural Networks", "Python"],
  },
  {
    id: "neural-pde",
    title: "FluidPDE-AI: Neural Turbulence Solver",
    category: "Physics-Informed AI",
    metrics: "1000x Solver Speedup vs Navier-Stokes",
    description: "Continuous-time neural operators for hyper-complex fluid dynamics simulation on distributed GPU clusters.",
    tags: ["Physics-AI", "Fourier Neural Operator", "JAX"],
  },
];

// Custom Shader for Project Card with Screen-Tear and Token Heatmap
const ProjectCardMaterialShader = {
  uniforms: {
    uTime: { value: 0 },
    uHover: { value: 0 },
    uColor: { value: new THREE.Color("#0b0c16") },
    uAccentColor: { value: new THREE.Color("#00f5d4") },
  },
  vertexShader: /* glsl */ `
    varying vec2 vUv;
    varying vec3 vNormal;
    uniform float uHover;
    uniform float uTime;

    void main() {
      vUv = uv;
      vNormal = normal;
      
      vec3 pos = position;
      // Holographic corner warp on hover
      if (uHover > 0.01) {
        float tear = sin(pos.y * 10.0 + uTime * 8.0) * uHover * 0.08;
        pos.x += tear;
        pos.z += sin(pos.x * 5.0 + uTime * 5.0) * uHover * 0.05;
      }
      
      gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
    }
  `,
  fragmentShader: /* glsl */ `
    uniform float uTime;
    uniform float uHover;
    uniform vec3 uColor;
    uniform vec3 uAccentColor;

    varying vec2 vUv;

    // Pseudo-random noise for token probability matrix
    float rand(vec2 st) {
      return fract(sin(dot(st.xy, vec2(12.9898,78.233))) * 43758.5453123);
    }

    void main() {
      // Base background
      vec3 base = uColor;

      // Token probability grid pattern
      vec2 grid = floor(vUv * 16.0);
      float cellProb = rand(grid + floor(uTime * 0.5));

      vec3 gridColor = mix(vec3(0.04, 0.05, 0.12), uAccentColor * 0.8, cellProb * 0.4);

      // Cybernetic scanlines
      float scanline = sin(vUv.y * 120.0 + uTime * 4.0) * 0.05 + 0.95;

      // Glowing border line
      float borderX = step(vUv.x, 0.02) + step(0.98, vUv.x);
      float borderY = step(vUv.y, 0.02) + step(0.98, vUv.y);
      float border = clamp(borderX + borderY, 0.0, 1.0);

      vec3 finalColor = mix(gridColor, uAccentColor, border * 0.7);

      // Chromatic aberration glitch pulse on hover
      if (uHover > 0.1) {
        float pulse = sin(uTime * 12.0) * 0.5 + 0.5;
        finalColor += uAccentColor * pulse * 0.25;
      }

      gl_FragColor = vec4(finalColor * scanline, 0.85);
    }
  `,
};

function ProjectCard({
  project,
  index,
  total,
  onSelect,
}: {
  project: ProjectData;
  index: number;
  total: number;
  onSelect: (p: ProjectData) => void;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);

  // Position stacked in 3D depth space
  const angle = (index / total) * Math.PI * 0.8 - Math.PI * 0.4;
  const x = Math.sin(angle) * 3.8;
  const z = Math.cos(angle) * 1.5 - (index * 0.6);
  const y = (index - (total - 1) / 2) * -0.4;

  const shaderMaterial = useMemo(() => {
    return new THREE.ShaderMaterial({
      vertexShader: ProjectCardMaterialShader.vertexShader,
      fragmentShader: ProjectCardMaterialShader.fragmentShader,
      uniforms: THREE.UniformsUtils.clone(ProjectCardMaterialShader.uniforms),
      transparent: true,
      side: THREE.DoubleSide,
    });
  }, []);

  useFrame((state, delta) => {
    if (meshRef.current) {
      // Spring lerp rotation towards camera
      const targetRotY = hovered ? angle + 0.15 : angle;
      const targetScale = hovered ? 1.08 : 1.0;
      
      meshRef.current.rotation.y = THREE.MathUtils.lerp(meshRef.current.rotation.y, targetRotY, 0.1);
      meshRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.1);

      // Update Shader Uniforms
      const mat = meshRef.current.material as THREE.ShaderMaterial;
      mat.uniforms.uTime.value = state.clock.getElapsedTime();
      mat.uniforms.uHover.value = THREE.MathUtils.lerp(
        mat.uniforms.uHover.value,
        hovered ? 1.0 : 0.0,
        0.15
      );
    }
  });

  return (
    <group position={[x, y, z]}>
      <mesh
        ref={meshRef}
        material={shaderMaterial}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
        }}
        onPointerOut={() => setHovered(false)}
        onClick={(e) => {
          e.stopPropagation();
          onSelect(project);
        }}
      >
        <planeGeometry args={[2.8, 1.7]} />
        
        {/* Hologram Card Overlay Text */}
        <Html
          transform
          occlude
          position={[0, 0, 0.02]}
          className="pointer-events-none w-[280px] h-[170px] p-4 flex flex-col justify-between select-none"
        >
          <div>
            <div className="flex items-center justify-between text-[10px] text-[#00f5d4] tracking-widest font-mono mb-1">
              <span>[{project.category}]</span>
              <span>#{project.id}</span>
            </div>
            <h3 className="font-display text-sm font-bold text-white leading-snug">
              {project.title}
            </h3>
          </div>

          <div>
            <p className="text-[11px] text-slate-300 line-clamp-2 mb-2 font-mono">
              {project.description}
            </p>
            <div className="flex flex-wrap gap-1">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-1.5 py-0.5 text-[9px] bg-[#00f5d4]/10 text-[#00f5d4] border border-[#00f5d4]/30 rounded font-mono"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </Html>
      </mesh>
    </group>
  );
}

export function ProjectShowcase({ onSelectProject }: { onSelectProject: (p: ProjectData) => void }) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      // Gentle idle sway
      groupRef.current.position.y = Math.sin(state.clock.getElapsedTime() * 0.5) * 0.1;
    }
  });

  return (
    <group ref={groupRef} position={[0, -0.2, 0]}>
      {PROJECTS.map((project, idx) => (
        <ProjectCard
          key={project.id}
          project={project}
          index={idx}
          total={PROJECTS.length}
          onSelect={onSelectProject}
        />
      ))}
    </group>
  );
}
