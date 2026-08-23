"use client";

import React, { useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { simulationVertexShader, simulationFragmentShader } from "@/shaders/simulationShader";
import { renderVertexShader, renderFragmentShader } from "@/shaders/renderShader";

interface ParticlesFBOProps {
  morphState: number;
  scrollSpeed: number;
  particleCount?: number;
}

export function ParticlesFBO({ morphState, scrollSpeed, particleCount = 131072 }: ParticlesFBOProps) {
  const { gl } = useThree();

  // FBO Texture Dimensions (e.g. 512 x 256 = 131,072 particles)
  const width = 512;
  const height = Math.floor(particleCount / width);
  const size = width * height;

  // Generate initial particle positions texture data
  const { positionsTexture, uvs, positions } = useMemo(() => {
    const data = new Float32Array(size * 4);
    const uvsArray = new Float32Array(size * 2);
    const posArray = new Float32Array(size * 3);

    for (let i = 0; i < size; i++) {
      const i3 = i * 3;
      const i4 = i * 4;

      // Random points in sphere / box
      const u = Math.random();
      const v = Math.random();
      const theta = u * 2.0 * Math.PI;
      const phi = Math.acos(2.0 * v - 1.0);
      const r = 2.5 * Math.cbrt(Math.random());

      const x = r * Math.sin(phi) * Math.cos(theta);
      const y = r * Math.sin(phi) * Math.sin(theta);
      const z = r * Math.cos(phi);

      data[i4] = x;
      data[i4 + 1] = y;
      data[i4 + 2] = z;
      data[i4 + 3] = Math.random(); // seed phase

      // UV attributes to lookup texture coordinates in vertex shader
      const ux = (i % width) / width;
      const uy = Math.floor(i / width) / height;

      uvsArray[i * 2] = ux;
      uvsArray[i * 2 + 1] = uy;

      posArray[i3] = ux;
      posArray[i3 + 1] = uy;
      posArray[i3 + 2] = 0;
    }

    const texture = new THREE.DataTexture(
      data,
      width,
      height,
      THREE.RGBAFormat,
      THREE.FloatType
    );
    texture.needsUpdate = true;

    return {
      positionsTexture: texture,
      uvs: uvsArray,
      positions: posArray,
    };
  }, [size, width, height]);

  // Create Ping-Pong Render Targets
  const targetA = useMemo(() => {
    return new THREE.WebGLRenderTarget(width, height, {
      minFilter: THREE.NearestFilter,
      magFilter: THREE.NearestFilter,
      format: THREE.RGBAFormat,
      type: THREE.FloatType,
      stencilBuffer: false,
      depthBuffer: false,
    });
  }, [width, height]);

  const targetB = useMemo(() => {
    return targetA.clone();
  }, [targetA]);

  const currentTarget = useRef(targetA);
  const nextTarget = useRef(targetB);

  // Orthographic Camera and Quad Scene for FBO simulation pass
  const simScene = useMemo(() => new THREE.Scene(), []);
  const simCamera = useMemo(() => new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), []);

  const simMaterial = useMemo(() => {
    return new THREE.ShaderMaterial({
      vertexShader: simulationVertexShader,
      fragmentShader: simulationFragmentShader,
      uniforms: {
        uPosition: { value: positionsTexture },
        uOrigin: { value: positionsTexture },
        uTime: { value: 0 },
        uDelta: { value: 0.016 },
        uMorphState: { value: morphState },
        uMouse: { value: new THREE.Vector3(0, 0, 0) },
        uScrollSpeed: { value: 0 },
      },
    });
  }, [positionsTexture, morphState]);

  const simQuad = useMemo(() => {
    const geo = new THREE.PlaneGeometry(2, 2);
    const mesh = new THREE.Mesh(geo, simMaterial);
    simScene.add(mesh);
    return mesh;
  }, [simScene, simMaterial]);

  // Particle Render Material
  const renderMaterial = useMemo(() => {
    return new THREE.ShaderMaterial({
      vertexShader: renderVertexShader,
      fragmentShader: renderFragmentShader,
      uniforms: {
        uPosition: { value: targetA.texture },
        uPointSize: { value: 28.0 },
        uTime: { value: 0 },
        uMorphState: { value: morphState },
      },
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
  }, [targetA, morphState]);

  // Mouse interaction state
  const mousePos = useRef(new THREE.Vector3(0, 0, 0));
  const prevMouse = useRef({ x: 0, y: 0 });

  useFrame((state, delta) => {
    // Track normalized mouse coordinates and velocity
    const mx = state.pointer.x;
    const my = state.pointer.y;
    const dx = mx - prevMouse.current.x;
    const dy = my - prevMouse.current.y;
    const vel = Math.sqrt(dx * dx + dy * dy);

    mousePos.current.set(mx, my, vel);
    prevMouse.current = { x: mx, y: my };

    // Update Simulation Uniforms
    simMaterial.uniforms.uTime.value = state.clock.getElapsedTime();
    simMaterial.uniforms.uDelta.value = Math.min(delta, 0.05);
    simMaterial.uniforms.uMorphState.value = THREE.MathUtils.lerp(
      simMaterial.uniforms.uMorphState.value,
      morphState,
      0.08
    );
    simMaterial.uniforms.uMouse.value.copy(mousePos.current);
    simMaterial.uniforms.uScrollSpeed.value = scrollSpeed;
    simMaterial.uniforms.uPosition.value = currentTarget.current.texture;

    // Execute Simulation Pass to offscreen FBO target
    gl.setRenderTarget(nextTarget.current);
    gl.render(simScene, simCamera);
    gl.setRenderTarget(null);

    // Swap Ping-Pong Buffers
    const temp = currentTarget.current;
    currentTarget.current = nextTarget.current;
    nextTarget.current = temp;

    // Update Render Material Uniforms
    renderMaterial.uniforms.uPosition.value = currentTarget.current.texture;
    renderMaterial.uniforms.uTime.value = state.clock.getElapsedTime();
    renderMaterial.uniforms.uMorphState.value = simMaterial.uniforms.uMorphState.value;
  });

  // Geometry attributes for particle render mesh
  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geo.setAttribute("uv", new THREE.BufferAttribute(uvs, 2));
    return geo;
  }, [positions, uvs]);

  return <points geometry={geometry} material={renderMaterial} />;
}
