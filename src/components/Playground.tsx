"use client";

import React, { useState, useMemo } from "react";
import { Sliders, Cpu, Activity, Zap, Play, RefreshCw } from "lucide-react";

export function Playground() {
  const [temperature, setTemperature] = useState(0.7);
  const [latentDim, setLatentDim] = useState(512);
  const [sparsity, setSparsity] = useState(65);
  const [attentionHeads, setAttentionHeads] = useState(8);
  const [isRunning, setIsRunning] = useState(false);
  const [inferenceTime, setInferenceTime] = useState(1.42);

  // Generate simulated weight matrix heatmap
  const matrixData = useMemo(() => {
    const rows = 12;
    const cols = 24;
    const data = [];
    for (let r = 0; r < rows; r++) {
      const row = [];
      for (let c = 0; c < cols; c++) {
        const val = Math.sin(r * 0.5 + c * 0.3 + temperature * 5) * 0.5 + 0.5;
        const active = val > (sparsity / 100);
        row.push({ val: active ? val : 0, active });
      }
      data.push(row);
    }
    return data;
  }, [temperature, sparsity]);

  const triggerInference = () => {
    setIsRunning(true);
    const start = performance.now();
    setTimeout(() => {
      const end = performance.now();
      setInferenceTime(parseFloat((1.1 + Math.random() * 0.8).toFixed(2)));
      setIsRunning(false);
    }, 400);
  };

  return (
    <div className="w-full max-w-6xl mx-auto p-6 hud-glass rounded-xl border border-[#00f5d4]/20 my-16 shadow-2xl relative overflow-hidden">
      {/* Header telemetry */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between border-b border-[#00f5d4]/20 pb-4 mb-6 gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-[#00f5d4] uppercase tracking-wider mb-1">
            <Cpu className="w-4 h-4 text-[#00f5d4] animate-pulse" />
            <span>[WebGPU / ONNX Edge Runtime Visualizer]</span>
          </div>
          <h2 className="font-display text-2xl font-bold text-white">
            Latent Space Weight & Inference Simulator
          </h2>
        </div>

        <div className="flex items-center gap-4 text-xs font-mono">
          <div className="hud-glass px-3 py-1.5 rounded border border-[#00f5d4]/30 flex items-center gap-2">
            <Activity className="w-3.5 h-3.5 text-[#00f5d4]" />
            <span className="text-slate-400">Latency:</span>
            <span className="text-[#00f5d4] font-bold">{inferenceTime} ms</span>
          </div>

          <button
            onClick={triggerInference}
            disabled={isRunning}
            className="px-4 py-2 bg-[#00f5d4] hover:bg-[#00f5d4]/80 text-[#030307] font-bold rounded flex items-center gap-2 transition-all font-mono shadow-[0_0_15px_rgba(0,245,212,0.4)] disabled:opacity-50"
          >
            {isRunning ? (
              <RefreshCw className="w-4 h-4 animate-spin" />
            ) : (
              <Play className="w-4 h-4 fill-current" />
            )}
            <span>{isRunning ? "EXECUTING KERNEL..." : "RUN EDGE INFERENCE"}</span>
          </button>
        </div>
      </div>

      {/* Control Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Sliders Panel */}
        <div className="space-y-5 hud-glass p-5 rounded-lg border border-white/5">
          <div className="flex items-center justify-between text-xs font-mono border-b border-white/10 pb-2 text-slate-300">
            <span className="flex items-center gap-1.5 text-[#00f5d4]">
              <Sliders className="w-3.5 h-3.5" /> Hyperparameters
            </span>
            <span>INT4 / FP16 Mixed</span>
          </div>

          {/* Temperature */}
          <div>
            <div className="flex justify-between text-xs font-mono mb-1.5">
              <span className="text-slate-300">Sampling Temperature:</span>
              <span className="text-[#00f5d4]">{temperature}</span>
            </div>
            <input
              type="range"
              min="0.1"
              max="2.0"
              step="0.05"
              value={temperature}
              onChange={(e) => setTemperature(parseFloat(e.target.value))}
              className="w-full accent-[#00f5d4] bg-slate-900 h-1.5 rounded cursor-pointer"
            />
          </div>

          {/* Latent Dimension */}
          <div>
            <div className="flex justify-between text-xs font-mono mb-1.5">
              <span className="text-slate-300">Latent Vector Dimension:</span>
              <span className="text-[#7928ca] font-bold">{latentDim} d</span>
            </div>
            <input
              type="range"
              min="128"
              max="2048"
              step="128"
              value={latentDim}
              onChange={(e) => setLatentDim(parseInt(e.target.value))}
              className="w-full accent-[#7928ca] bg-slate-900 h-1.5 rounded cursor-pointer"
            />
          </div>

          {/* Sparsity Threshold */}
          <div>
            <div className="flex justify-between text-xs font-mono mb-1.5">
              <span className="text-slate-300">Pruning Sparsity:</span>
              <span className="text-[#ffb703] font-bold">{sparsity}%</span>
            </div>
            <input
              type="range"
              min="10"
              max="95"
              step="5"
              value={sparsity}
              onChange={(e) => setSparsity(parseInt(e.target.value))}
              className="w-full accent-[#ffb703] bg-slate-900 h-1.5 rounded cursor-pointer"
            />
          </div>

          {/* Attention Heads */}
          <div>
            <div className="flex justify-between text-xs font-mono mb-1.5">
              <span className="text-slate-300">Multi-Head Count:</span>
              <span className="text-[#00f5d4] font-bold">{attentionHeads} Heads</span>
            </div>
            <input
              type="range"
              min="2"
              max="32"
              step="2"
              value={attentionHeads}
              onChange={(e) => setAttentionHeads(parseInt(e.target.value))}
              className="w-full accent-[#00f5d4] bg-slate-900 h-1.5 rounded cursor-pointer"
            />
          </div>
        </div>

        {/* Real-time Tensor Matrix Visualizer */}
        <div className="lg:col-span-2 hud-glass p-5 rounded-lg border border-white/5 flex flex-col justify-between">
          <div className="flex items-center justify-between text-xs font-mono border-b border-white/10 pb-2 mb-4">
            <span className="text-[#00f5d4] flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5" /> Tensor Weight Density Map
            </span>
            <span className="text-slate-400">
              Active Neurons: {matrixData.flat().filter((c) => c.active).length} / {12 * 24}
            </span>
          </div>

          {/* Grid render */}
          <div className="grid grid-cols-24 gap-1 w-full bg-[#030307] p-3 rounded border border-white/10 my-auto">
            {matrixData.map((row, rIdx) =>
              row.map((cell, cIdx) => (
                <div
                  key={`${rIdx}-${cIdx}`}
                  className="h-5 rounded-sm transition-all duration-300 relative group"
                  style={{
                    backgroundColor: cell.active
                      ? `rgba(0, 245, 212, ${cell.val})`
                      : "rgba(11, 12, 22, 0.8)",
                    border: cell.active ? "1px solid rgba(0,245,212,0.4)" : "1px solid rgba(255,255,255,0.03)",
                    boxShadow: cell.active ? `0 0 6px rgba(0, 245, 212, ${cell.val * 0.5})` : "none",
                  }}
                >
                  <div className="opacity-0 group-hover:opacity-100 absolute -top-7 left-1/2 -translate-x-1/2 bg-black px-1.5 py-0.5 rounded text-[8px] font-mono text-[#00f5d4] z-20 pointer-events-none whitespace-nowrap border border-[#00f5d4]">
                    val: {cell.val.toFixed(2)}
                  </div>
                </div>
              ))
            )}
          </div>

          <div className="flex items-center justify-between text-[11px] text-slate-400 font-mono mt-4 pt-2 border-t border-white/10">
            <span>Kernel: FlashAttention-3 (Triton)</span>
            <span>Target: WebGPU Shading Language (WGSL)</span>
          </div>
        </div>
      </div>
    </div>
  );
}
