"use client";

import React, { useState } from "react";
import { Terminal, Send, CheckCircle2, Radio } from "lucide-react";

export function ContactMatrix() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "Collaborative AI Research",
    message: "",
  });
  const [isTransmitting, setIsTransmitting] = useState(false);
  const [logs, setLogs] = useState<string[]>([]);
  const [transmitted, setTransmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsTransmitting(true);
    setLogs(["[INIT] Establishing quantum signal socket..."]);

    setTimeout(() => {
      setLogs((prev) => [...prev, "[OK] Encrypting transmission payload with AES-256-GCM..."]);
    }, 600);

    setTimeout(() => {
      setLogs((prev) => [...prev, "[OK] Routing via Neural Manifold Node #8492..."]);
    }, 1200);

    setTimeout(() => {
      setLogs((prev) => [...prev, "[SUCCESS] Signal transmitted to Dr. Vance's lab terminal."]);
      setIsTransmitting(false);
      setTransmitted(true);
    }, 1800);
  };

  return (
    <div className="w-full max-w-4xl mx-auto p-8 hud-glass rounded-xl border border-[#00f5d4]/20 my-24 shadow-2xl relative overflow-hidden">
      {/* Background Signal Emitter Circle */}
      <div className="absolute -top-24 -right-24 w-72 h-72 bg-[#00f5d4]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-[#7928ca]/10 rounded-full blur-3xl pointer-events-none" />

      {/* Title Header */}
      <div className="flex items-center gap-3 mb-6 pb-4 border-b border-[#00f5d4]/20">
        <Radio className="w-6 h-6 text-[#00f5d4] animate-pulse" />
        <div>
          <span className="text-xs font-mono text-[#00f5d4] uppercase tracking-widest block">
            [Holographic Signal Emitter Matrix]
          </span>
          <h2 className="font-display text-3xl font-bold text-white">
            Initiate Quantum Transmission
          </h2>
        </div>
      </div>

      {transmitted ? (
        <div className="py-12 text-center space-y-4">
          <CheckCircle2 className="w-16 h-16 text-[#00f5d4] mx-auto animate-bounce" />
          <h3 className="font-display text-2xl font-bold text-white">
            Transmission Delivered
          </h3>
          <p className="text-slate-300 font-mono text-sm max-w-md mx-auto">
            Your encrypted packet has been logged in Dr. Vance&apos;s neural inbox. Expect a response within 24-48 standard hours.
          </p>
          <button
            onClick={() => {
              setTransmitted(false);
              setLogs([]);
              setFormData({ name: "", email: "", subject: "Collaborative AI Research", message: "" });
            }}
            className="px-6 py-2.5 bg-slate-900 text-[#00f5d4] border border-[#00f5d4]/30 rounded font-mono text-xs hover:bg-[#00f5d4]/10 transition-all mt-4"
          >
            TRANSMIT ANOTHER SIGNAL
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Sender Name */}
            <div>
              <label className="block text-xs font-mono text-slate-300 mb-1.5 uppercase">
                // Identity Name
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Dr. Claude Shannon"
                className="w-full bg-[#030307]/80 border border-white/10 rounded px-4 py-2.5 text-sm font-mono text-white focus:outline-none focus:border-[#00f5d4] transition-all"
              />
            </div>

            {/* Neural Address / Email */}
            <div>
              <label className="block text-xs font-mono text-slate-300 mb-1.5 uppercase">
                // Neural Address (Email)
              </label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="shannon@bell-labs.ai"
                className="w-full bg-[#030307]/80 border border-white/10 rounded px-4 py-2.5 text-sm font-mono text-white focus:outline-none focus:border-[#00f5d4] transition-all"
              />
            </div>
          </div>

          {/* Subject */}
          <div>
            <label className="block text-xs font-mono text-slate-300 mb-1.5 uppercase">
              // Signal Protocol (Subject)
            </label>
            <select
              value={formData.subject}
              onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
              className="w-full bg-[#030307]/80 border border-white/10 rounded px-4 py-2.5 text-sm font-mono text-white focus:outline-none focus:border-[#00f5d4] transition-all"
            >
              <option value="Collaborative AI Research">Collaborative AI / ML Research</option>
              <option value="Keynote Speaking & Advisory">Keynote Speaking & Advisory</option>
              <option value="Systems Infrastructure Consultation">Systems Infrastructure Consultation</option>
              <option value="General Technical Inquiry">General Technical Inquiry</option>
            </select>
          </div>

          {/* Message */}
          <div>
            <label className="block text-xs font-mono text-slate-300 mb-1.5 uppercase">
              // Encoded Transmission Payload (Message)
            </label>
            <textarea
              required
              rows={4}
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              placeholder="Detail your research proposal, compute requirements, or consultation inquiry..."
              className="w-full bg-[#030307]/80 border border-white/10 rounded px-4 py-2.5 text-sm font-mono text-white focus:outline-none focus:border-[#00f5d4] transition-all resize-none"
            />
          </div>

          {/* Terminal Signal Log Output */}
          {logs.length > 0 && (
            <div className="p-3 bg-[#030307] rounded border border-white/10 font-mono text-xs space-y-1">
              <div className="flex items-center gap-1.5 text-slate-400 border-b border-white/10 pb-1 mb-1">
                <Terminal className="w-3.5 h-3.5 text-[#00f5d4]" />
                <span>SIGNAL TRANSMISSION LOGS</span>
              </div>
              {logs.map((log, i) => (
                <div key={i} className="text-[#00f5d4]">
                  {log}
                </div>
              ))}
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isTransmitting}
            className="w-full py-3 bg-[#00f5d4] hover:bg-[#00f5d4]/80 text-[#030307] font-mono font-bold text-sm rounded flex items-center justify-center gap-2 transition-all shadow-[0_0_20px_rgba(0,245,212,0.4)] disabled:opacity-50"
          >
            <Send className="w-4 h-4" />
            <span>{isTransmitting ? "TRANSMITTING SIGNAL..." : "BROADCAST TRANSMISSION"}</span>
          </button>
        </form>
      )}
    </div>
  );
}
