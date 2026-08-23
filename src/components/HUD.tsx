"use client";

import React, { useState, useEffect } from "react";
import { Activity, ShieldCheck, Orbit, Layers, Sparkles, Terminal } from "lucide-react";

interface HUDProps {
  activeState: number;
  onSelectState: (stateIndex: number) => void;
  fps: number;
}

export function HUD({ activeState, onSelectState, fps }: HUDProps) {
  const [coords, setCoords] = useState({ x: 0.0, y: 0.0, z: 5.0 });

  // Update coordinate telemetry
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = ((e.clientX / window.innerWidth) * 2 - 1) * 3.5;
      const y = (-(e.clientY / window.innerHeight) * 2 + 1) * 2.5;
      setCoords({
        x: parseFloat(x.toFixed(2)),
        y: parseFloat(y.toFixed(2)),
        z: 5.0,
      });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const stateNames = [
    { label: "01. POINT CLOUD MANIFOLD", icon: Orbit },
    { label: "02. ATTENTION TENSOR FLOW", icon: Layers },
    { label: "03. LATENT SINGULARITY", icon: Sparkles },
  ];

  return (
    <div className="fixed inset-0 pointer-events-none z-50 flex flex-col justify-between p-6 select-none font-mono">
      {/* Top Header Navigation & Telemetry */}
      <header className="flex items-center justify-between w-full pointer-events-auto">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg hud-glass flex items-center justify-center border border-[#00f5d4]/40 glow-cyan">
            <Terminal className="w-5 h-5 text-[#00f5d4]" />
          </div>
          <div>
            <h1 className="font-display font-bold text-sm tracking-wider text-white">
              DR. AURA VANCE
            </h1>
            <p className="text-[10px] text-[#00f5d4] tracking-widest uppercase">
              PRINCIPAL AI/ML SYSTEMS RESEARCHER
            </p>
          </div>
        </div>

        {/* Diagnostic Monitors */}
        <div className="hidden md:flex items-center gap-4 text-[11px]">
          {/* Real-time FPS */}
          <div className="hud-glass px-3 py-1.5 rounded border border-[#00f5d4]/20 flex items-center gap-2">
            <Activity className="w-3.5 h-3.5 text-[#00f5d4] animate-pulse" />
            <span className="text-slate-400">FPS:</span>
            <span className="text-[#00f5d4] font-bold">{fps}</span>
          </div>

          {/* Simulated GPU Latency */}
          <div className="hud-glass px-3 py-1.5 rounded border border-[#7928ca]/30 flex items-center gap-2">
            <span className="text-slate-400">GPU INF:</span>
            <span className="text-[#7928ca] font-bold">1.18 ms</span>
          </div>

          {/* Telemetry Coordinates */}
          <div className="hud-glass px-3 py-1.5 rounded border border-white/10 flex items-center gap-2 text-slate-300">
            <span className="text-[#ffb703]">XYZ:</span>
            <span>[{coords.x}, {coords.y}, {coords.z}]</span>
          </div>

          <div className="hud-glass px-3 py-1.5 rounded border border-[#00f5d4]/20 flex items-center gap-1.5 text-[#00f5d4]">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>WEBGPU / GL2 ONLINE</span>
          </div>
        </div>
      </header>

      {/* Floating Left Coordinates & System Logs */}
      <div className="hidden lg:block absolute left-6 top-1/2 -translate-y-1/2 space-y-3 pointer-events-auto">
        <div className="text-[10px] text-slate-400 uppercase tracking-widest mb-2">
          // Topology Morph Select
        </div>
        {stateNames.map((st, idx) => {
          const Icon = st.icon;
          const isActive = activeState === idx;
          return (
            <button
              key={st.label}
              onClick={() => onSelectState(idx)}
              className={`w-full px-4 py-2.5 rounded-lg text-left text-xs font-mono flex items-center gap-3 transition-all duration-300 hud-glass-hover ${
                isActive
                  ? "bg-[#00f5d4]/15 border-l-4 border-l-[#00f5d4] border-t border-r border-b border-[#00f5d4]/40 text-[#00f5d4] font-bold shadow-[0_0_20px_rgba(0,245,212,0.2)]"
                  : "hud-glass text-slate-300 border border-white/10 hover:text-white"
              }`}
            >
              <Icon className={`w-4 h-4 ${isActive ? "text-[#00f5d4]" : "text-slate-400"}`} />
              <span>{st.label}</span>
            </button>
          );
        })}
      </div>

      {/* Bottom Footer Telemetry Bar */}
      <footer className="w-full flex items-center justify-between text-[11px] text-slate-400 border-t border-white/10 pt-3 pointer-events-auto">
        <div className="flex items-center gap-6">
          <span>LOC: STANFORD AI LABS / LATENT HQ</span>
          <span className="hidden sm:inline">KERNEL: GPGPU-PONG-V4</span>
        </div>

        <div className="flex items-center gap-4 text-[#00f5d4]">
          <a href="#projects" className="hover:underline">
            [PROJECTS]
          </a>
          <a href="#papers" className="hover:underline">
            [PAPERS]
          </a>
          <a href="#playground" className="hover:underline">
            [PLAYGROUND]
          </a>
          <a href="#contact" className="hover:underline">
            [TRANSMIT]
          </a>
        </div>
      </footer>
    </div>
  );
}
