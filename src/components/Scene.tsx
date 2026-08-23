"use client";

import React, { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { ParticlesFBO } from "@/components/ParticlesFBO";
import { ProjectShowcase, ProjectData } from "@/components/ProjectShowcase";
import { ResearchGraph, PaperNode } from "@/components/ResearchGraph";
import { PostEffects } from "@/components/PostEffects";
import * as THREE from "three";

interface SceneContentProps {
  morphState: number;
  scrollSpeed: number;
  onSelectProject: (p: ProjectData) => void;
  onSelectPaper: (p: PaperNode) => void;
  onFPSUpdate: (fps: number) => void;
}

function SceneContent({
  morphState,
  scrollSpeed,
  onSelectProject,
  onSelectPaper,
  onFPSUpdate,
}: SceneContentProps) {
  const frameCount = useRef(0);
  const lastTime = useRef(performance.now());

  useFrame((state) => {
    // Smooth camera drift based on mouse pointer
    state.camera.position.x = THREE.MathUtils.lerp(
      state.camera.position.x,
      state.pointer.x * 0.8,
      0.05
    );
    state.camera.position.y = THREE.MathUtils.lerp(
      state.camera.position.y,
      state.pointer.y * 0.5,
      0.05
    );
    state.camera.lookAt(0, 0, 0);

    // FPS Meter
    frameCount.current++;
    const now = performance.now();
    if (now - lastTime.current >= 500) {
      const calculatedFPS = Math.round((frameCount.current * 1000) / (now - lastTime.current));
      onFPSUpdate(calculatedFPS);
      frameCount.current = 0;
      lastTime.current = now;
    }
  });

  return (
    <>
      <ambientLight intensity={0.4} />
      <directionalLight position={[10, 10, 10]} intensity={1.5} color="#00f5d4" />
      <pointLight position={[-10, -10, -10]} intensity={2.0} color="#7928ca" />

      {/* GPGPU Neural Particle Fluid Field */}
      <ParticlesFBO morphState={morphState} scrollSpeed={scrollSpeed} />

      {/* 3D Model Zoo Project Deck */}
      <group position={[0, -0.5, 0]}>
        <ProjectShowcase onSelectProject={onSelectProject} />
      </group>

      {/* 3D Research Node Galaxy Graph */}
      <group position={[0, 3.5, -2]}>
        <ResearchGraph onSelectPaper={onSelectPaper} />
      </group>

      {/* Cinematic Post Processing Pipeline */}
      <PostEffects focalLength={0.02} scrollSpeed={scrollSpeed} />

      {/* Soft camera controls */}
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        maxPolarAngle={Math.PI / 1.8}
        minPolarAngle={Math.PI / 2.5}
      />
    </>
  );
}

export function MainScene(props: SceneContentProps) {
  return (
    <div className="fixed inset-0 w-full h-full pointer-events-auto z-0 bg-[#030307]">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 60 }}
        dpr={[1, 2]}
        gl={{
          antialias: true,
          alpha: false,
          powerPreference: "high-performance",
        }}
      >
        <SceneContent {...props} />
      </Canvas>
    </div>
  );
}
