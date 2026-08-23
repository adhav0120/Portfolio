"use client";

import React, { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import {
  EffectComposer,
  DepthOfField,
  ChromaticAberration,
  Vignette,
  Noise,
  Bloom,
} from "@react-three/postprocessing";
import { BlendFunction } from "postprocessing";
import * as THREE from "three";

interface PostEffectsProps {
  focalLength?: number;
  scrollSpeed?: number;
}

export function PostEffects({ focalLength = 0.02, scrollSpeed = 0 }: PostEffectsProps) {
  const chromaticRef = useRef<any>(null);

  useFrame(() => {
    if (chromaticRef.current) {
      // Scale chromatic aberration dynamically based on scroll acceleration
      const offsetVal = 0.002 + Math.min(Math.abs(scrollSpeed) * 0.0005, 0.015);
      chromaticRef.current.offset.set(offsetVal, offsetVal);
    }
  });

  return (
    <EffectComposer multisampling={4}>
      {/* Cinematic Depth of Field (Bokeh) */}
      <DepthOfField
        focusDistance={0.015}
        focalLength={focalLength}
        bokehScale={5.0}
        height={480}
      />

      {/* Bloom for glowing particle fields */}
      <Bloom
        intensity={1.2}
        luminanceThreshold={0.2}
        luminanceSmoothing={0.9}
        blendFunction={BlendFunction.SCREEN}
      />

      {/* Chromatic Aberration responsive to scroll velocity */}
      <ChromaticAberration
        ref={chromaticRef}
        offset={new THREE.Vector2(0.002, 0.002)}
      />

      {/* Film Noise to prevent 8-bit color banding */}
      <Noise opacity={0.04} blendFunction={BlendFunction.OVERLAY} />

      {/* Cinematic Vignette */}
      <Vignette eskil={false} offset={0.2} darkness={1.1} />
    </EffectComposer>
  );

}
