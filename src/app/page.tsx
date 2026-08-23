"use client";

import React, { useState, useEffect, useRef } from "react";
import {
  Cpu,
  Mail,
  MapPin,
  Sparkles,
  FileText,
  Code2,
  Brain,
  Smartphone,
  Database,
  Terminal,
  Award,
  ShieldCheck,
  CheckCircle2,
  Layers,
  ExternalLink,
  Briefcase,
  GraduationCap,
  Send,
  X,
  Menu,
  Check,
  Copy,
  ArrowUpRight,
  MessageSquare,
} from "lucide-react";

function GithubIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}

function LinkedinIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.25V10.9H6.46M7.86 6.72a1.49 1.49 0 0 0-1.49 1.49c0 .82.67 1.49 1.49 1.49a1.49 1.49 0 0 0 1.49-1.49c0-.82-.67-1.49-1.49-1.49z" />
    </svg>
  );
}

export interface ProjectData {
  id: number;
  category: string;
  catId: string;
  title: string;
  description: string;
  architectureDetails: string;
  metrics: { name: string; value: string }[];
  stack: string[];
  repoUrl: string;
}

export const PROJECTS: ProjectData[] = [
  {
    id: 1,
    category: "SYNTHETIC MEDIA AI // TRANSFORMERS",
    catId: "synthetic",
    title: "Synchronous Audio & Visual Analysis for Synthetic Media Detection",
    description:
      "Real-time pipeline to identify AI-generated synthetic media and deepfakes in live video streams by cross-correlating synchronized audio and video temporal streams using multi-modal Transformer architectures.",
    architectureDetails:
      "Engineered a dual-stream spatial-temporal Cross-Attention Transformer that ingests lip sync landmark coordinates and mel-spectrogram audio features simultaneously. Employs temporal cross-correlation loss to flag micro-desynchronizations in deepfake streams with <2ms latency.",
    metrics: [
      { name: "Detection Accuracy", value: "99.4%" },
      { name: "Inference Speed", value: "1.2ms/frame" },
      { name: "Model Size", value: "14.2 MB (Quantized)" },
    ],
    stack: [
      "Python",
      "Transformer Architectures",
      "Deep Learning",
      "Audio/Video Processing",
      "PyTorch",
    ],
    repoUrl:
      "https://github.com/adhav0120/Synchronous-Audio-Visual-Analysis-for-the-Detection-of-Synthetic-Media-in-Real--Time-Conference",
  },
  {
    id: 2,
    category: "ON-DEVICE AI MOBILE // PRIVACY PRESERVING",
    catId: "ondevice",
    title: "LiveGuard – Privacy-Focused Deepfake Detection Android App",
    description:
      "Real-time Android application detecting voice and video deepfakes during active calls using optimized local on-device neural inference with hybrid cloud fallback.",
    architectureDetails:
      "Designed for zero-data leakage by deploying INT8 TFLite/ONNX models directly on mobile NPU hardware. Utilizes Android AudioRecord & Camera2 APIs to stream buffer frames into lightweight MobileNetV4 + Conformer models.",
    metrics: [
      { name: "On-Device Latency", value: "4.8ms" },
      { name: "Battery Overhead", value: "< 2.1%" },
      { name: "Privacy Score", value: "100% Local" },
    ],
    stack: [
      "Android Studio",
      "On-Device AI",
      "Python",
      "TFLite / ONNX",
      "Cloud Inference APIs",
    ],
    repoUrl: "https://github.com/adhav0120/LiveGuard",
  },
  {
    id: 3,
    category: "COMPUTER VISION CV // SPATIAL TELEMETRY",
    catId: "vision",
    title: "AI Queue Monitoring System with Queue Jump Detection",
    description:
      "Automated spatial-temporal computer vision system monitoring real-time queue wait times and automatically detecting queue-jumping anomalies using object tracking.",
    architectureDetails:
      "Combines YOLOv8 spatial object detection with ByteTrack multi-object tracking. Calculates dynamic queue line vector geometries and flags trajectory anomalies when individuals bypass designated queue contours.",
    metrics: [
      { name: "Tracking Precision", value: "98.7%" },
      { name: "Stream Processing", value: "60 FPS" },
      { name: "Anomaly Recall", value: "97.2%" },
    ],
    stack: ["Python", "Computer Vision", "Deep Learning", "OpenCV", "YOLOv8"],
    repoUrl:
      "https://github.com/adhav0120/AI-Queue-Monitoring-System-with-Queue-Jump-Detection",
  },
  {
    id: 4,
    category: "WEB PLATFORM // UX ENGINE",
    catId: "web",
    title: "Datanerds.ai Travel Platform",
    description:
      "Responsive travel and hotel booking web application engineered with optimized UI navigation, streamlined search workflows, and responsive layout across desktop and mobile viewports.",
    architectureDetails:
      "Full-stack travel portal featuring instant fuzzy search filtering, client-side state caching, and responsive UI design tuned for sub-second page transitions.",
    metrics: [
      { name: "Lighthouse Score", value: "99 / 100" },
      { name: "Search Latency", value: "18ms" },
      { name: "Responsive Score", value: "100%" },
    ],
    stack: ["HTML5", "CSS3", "JavaScript", "Responsive UI", "UX Optimization"],
    repoUrl: "https://github.com/adhav0120",
  },
];

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectData | null>(null);
  const [projectCategory, setProjectCategory] = useState("all");
  const [contactStatus, setContactStatus] = useState("");
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [scrollProgress, setScrollProgress] = useState(0);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mouseRef = useRef({ x: -1000, y: -1000, radius: 180 });

  // Scroll Progress Listener
  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        setScrollProgress((window.scrollY / totalHeight) * 100);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Full-Screen Neural Network Mesh & Signal Pulses Motion Engine
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      initNetwork();
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("mousemove", handleMouseMove);

    interface NeuralNode {
      id: number;
      layer: number;
      x: number;
      y: number;
      baseX: number;
      baseY: number;
      radius: number;
      isHub: boolean;
      phase: number;
      color: string;
    }

    interface Synapse {
      from: NeuralNode;
      to: NeuralNode;
      weight: number;
    }

    interface SignalPulse {
      synapse: Synapse;
      progress: number;
      speed: number;
      color: string;
    }

    let nodes: NeuralNode[] = [];
    let synapses: Synapse[] = [];
    let pulses: SignalPulse[] = [];

    const numLayers = 5;

    const initNetwork = () => {
      nodes = [];
      synapses = [];
      pulses = [];

      const layerWidth = width / (numLayers - 1);

      let nodeId = 0;
      const layerNodes: NeuralNode[][] = [];

      for (let l = 0; l < numLayers; l++) {
        const currentLayerNodes: NeuralNode[] = [];
        const nodesInLayer = l === 0 || l === numLayers - 1 ? 7 : 10;
        const spacingY = height / (nodesInLayer + 1);

        for (let n = 0; n < nodesInLayer; n++) {
          const x = l * layerWidth + (Math.random() - 0.5) * (layerWidth * 0.3);
          const y = (n + 1) * spacingY + (Math.random() - 0.5) * 40;
          const isHub = Math.random() > 0.7;

          const node: NeuralNode = {
            id: nodeId++,
            layer: l,
            x: x,
            y: y,
            baseX: x,
            baseY: y,
            radius: isHub ? 3.5 : 2.0,
            isHub: isHub,
            phase: Math.random() * Math.PI * 2,
            color: isHub ? "#3b82f6" : "#14b8a6",
          };
          currentLayerNodes.push(node);
          nodes.push(node);
        }
        layerNodes.push(currentLayerNodes);
      }

      // Connect Layer i to Layer i+1
      for (let l = 0; l < numLayers - 1; l++) {
        const fromLayer = layerNodes[l];
        const toLayer = layerNodes[l + 1];

        fromLayer.forEach((fromNode) => {
          toLayer.forEach((toNode) => {
            if (Math.random() > 0.45) {
              const syn: Synapse = {
                from: fromNode,
                to: toNode,
                weight: Math.random() * 0.8 + 0.2,
              };
              synapses.push(syn);
            }
          });
        });
      }

      // Spawn Initial Signal Pulses
      for (let p = 0; p < 24; p++) {
        if (synapses.length > 0) {
          const syn = synapses[Math.floor(Math.random() * synapses.length)];
          pulses.push({
            synapse: syn,
            progress: Math.random(),
            speed: 0.003 + Math.random() * 0.005,
            color: Math.random() > 0.5 ? "#3b82f6" : "#14b8a6",
          });
        }
      }
    };

    initNetwork();

    let animId: number;
    let time = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      time += 0.02;

      const mouse = mouseRef.current;

      // 1. Update & Draw Synapse Edge Lines
      for (let i = 0; i < synapses.length; i++) {
        const syn = synapses[i];
        const f = syn.from;
        const t = syn.to;

        const dx = mouse.x - (f.x + t.x) / 2;
        const dy = mouse.y - (f.y + t.y) / 2;
        const distToMouse = Math.sqrt(dx * dx + dy * dy);

        let alpha = 0.12 * syn.weight;
        if (distToMouse < mouse.radius) {
          alpha = 0.35 * syn.weight;
        }

        ctx.beginPath();
        ctx.moveTo(f.x, f.y);
        ctx.lineTo(t.x, t.y);
        ctx.strokeStyle = `rgba(59, 130, 246, ${alpha})`;
        ctx.lineWidth = distToMouse < mouse.radius ? 1.0 : 0.6;
        ctx.stroke();
      }

      // 2. Update & Draw Signal Pulses Traveling Along Synapses
      for (let i = 0; i < pulses.length; i++) {
        const p = pulses[i];
        p.progress += p.speed;

        if (p.progress >= 1) {
          p.progress = 0;
          p.synapse = synapses[Math.floor(Math.random() * synapses.length)];
        }

        const fx = p.synapse.from.x;
        const fy = p.synapse.from.y;
        const tx = p.synapse.to.x;
        const ty = p.synapse.to.y;

        const px = fx + (tx - fx) * p.progress;
        const py = fy + (ty - fy) * p.progress;

        ctx.beginPath();
        ctx.arc(px, py, 2.5, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = 8;
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      // 3. Update & Draw Neural Nodes with Harmonic Motion & Cursor Physics
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];

        // Harmonic Float Oscillation
        const floatX = Math.sin(time + n.phase) * 6;
        const floatY = Math.cos(time + n.phase * 1.5) * 6;

        let targetX = n.baseX + floatX;
        let targetY = n.baseY + floatY;

        // Cursor Attraction / Repulsion
        const dx = mouse.x - targetX;
        const dy = mouse.y - targetY;
        const distToMouse = Math.sqrt(dx * dx + dy * dy);

        if (distToMouse < mouse.radius) {
          const force = (mouse.radius - distToMouse) / mouse.radius;
          const angle = Math.atan2(dy, dx);
          targetX -= Math.cos(angle) * force * 20;
          targetY -= Math.sin(angle) * force * 20;
        }

        n.x += (targetX - n.x) * 0.1;
        n.y += (targetY - n.y) * 0.1;

        // Draw Outer Glowing Halo for Hub Nodes
        if (n.isHub || distToMouse < mouse.radius) {
          ctx.beginPath();
          ctx.arc(n.x, n.y, n.radius * 2.5, 0, Math.PI * 2);
          ctx.fillStyle = distToMouse < mouse.radius ? "rgba(59, 130, 246, 0.25)" : "rgba(20, 184, 166, 0.15)";
          ctx.fill();
        }

        // Draw Core Node Circle
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius, 0, Math.PI * 2);
        ctx.fillStyle = distToMouse < mouse.radius ? "#60a5fa" : n.color;
        ctx.fill();
      }

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(animId);
    };
  }, []);

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setContactStatus("Transmitting message to adhavan.n2005@gmail.com...");

    try {
      const res = await fetch("https://formsubmit.co/ajax/adhavan.n2005@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          _subject: formData.subject || `New Portfolio Message from ${formData.name}`,
          message: formData.message
        })
      });

      if (res.ok) {
        setContactStatus(
          "Thank you! Your message has been transmitted directly to Adhavan's inbox (adhavan.n2005@gmail.com). You will receive a response shortly."
        );
        setFormData({ name: "", email: "", subject: "", message: "" });
      } else {
        window.location.href = `mailto:adhavan.n2005@gmail.com?subject=${encodeURIComponent(formData.subject || "Portfolio Contact")}&body=${encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`)}`;
        setContactStatus("Opening your email client to send the message to adhavan.n2005@gmail.com...");
      }
    } catch {
      window.location.href = `mailto:adhavan.n2005@gmail.com?subject=${encodeURIComponent(formData.subject || "Portfolio Contact")}&body=${encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`)}`;
      setContactStatus("Opening your email client to send the message to adhavan.n2005@gmail.com...");
    }
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("adhavan.n2005@gmail.com");
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const filteredProjects =
    projectCategory === "all"
      ? PROJECTS
      : PROJECTS.filter((p) => p.catId === projectCategory);

  return (
    <main className="relative min-h-screen bg-[#090d16] text-[#f1f5f9] font-mono overflow-x-hidden selection:bg-blue-500/30 selection:text-blue-300">
      {/* Scroll Progress Indicator Bar */}
      <div
        className="fixed top-0 left-0 h-1 bg-gradient-to-r from-blue-500 via-indigo-500 to-teal-400 z-[100] transition-all duration-150 shadow-[0_0_12px_rgba(59,130,246,0.5)]"
        style={{ width: `${scrollProgress}%` }}
      />

      {/* Ambient Radial Glass Lighting Glows */}
      <div className="ambient-glow-blue top-[-100px] left-[10%]" />
      <div className="ambient-glow-indigo top-[500px] right-[5%]" />
      <div className="ambient-glow-teal top-[1600px] left-[5%]" />
      <div className="ambient-glow-blue top-[2600px] right-[10%]" />

      {/* Interactive Neural Background Canvas & Ambient Grid */}
      <canvas
        ref={canvasRef}
        className="fixed inset-0 pointer-events-none z-0 opacity-70"
      />
      <div className="fixed inset-0 bg-tensor-grid z-0 pointer-events-none" />

      {/* STICKY GLASSMORPHIC NAVIGATION BAR */}
      <header className="fixed top-0 left-0 right-0 z-50 px-6 py-4">
        <div className="max-w-7xl mx-auto glass-panel rounded-2xl px-6 py-3.5 flex items-center justify-between shadow-2xl">
          {/* Brand Logo */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-9 h-9 rounded-xl bg-blue-500/15 border border-blue-400/30 flex items-center justify-center text-blue-400 group-hover:bg-blue-600 group-hover:text-white group-hover:shadow-[0_0_20px_rgba(59,130,246,0.5)] transition-all duration-300">
              <Cpu className="w-4 h-4" />
            </div>
            <div>
              <span className="font-display font-bold text-sm tracking-wide text-white group-hover:text-blue-400 transition-colors">
                ADHAVAN N
              </span>
              <span className="block text-[10px] text-slate-400 font-mono tracking-wider">
                AI Systems Engineer
              </span>
            </div>
          </a>

          {/* Nav Links */}
          <nav className="hidden md:flex items-center gap-8 text-xs font-mono text-slate-300">
            <a href="#about" className="hover:text-blue-400 transition-colors">
              About
            </a>
            <a href="#skills" className="hover:text-blue-400 transition-colors">
              Skills
            </a>
            <a href="#projects" className="hover:text-blue-400 transition-colors">
              Projects
            </a>
            <a href="#experience" className="hover:text-blue-400 transition-colors">
              Experience
            </a>
            <a href="#education" className="hover:text-blue-400 transition-colors">
              Education
            </a>
            <a href="#contact" className="hover:text-blue-400 transition-colors">
              Contact
            </a>
          </nav>

          {/* Header Action Button */}
          <div className="flex items-center gap-3">
            <a
              href="#contact"
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono bg-blue-600/90 hover:bg-blue-500 text-white font-medium transition-all shadow-lg shadow-blue-900/40 border-t border-white/25"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>Contact Me</span>
            </a>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden text-slate-300 hover:text-white p-1"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden max-w-7xl mx-auto mt-2 glass-panel rounded-2xl p-5 space-y-3 text-xs font-mono text-center shadow-2xl">
            <a
              href="#about"
              className="block py-2 text-slate-300 hover:text-blue-400"
              onClick={() => setMobileMenuOpen(false)}
            >
              About
            </a>
            <a
              href="#skills"
              className="block py-2 text-slate-300 hover:text-blue-400"
              onClick={() => setMobileMenuOpen(false)}
            >
              Skills
            </a>
            <a
              href="#projects"
              className="block py-2 text-slate-300 hover:text-blue-400"
              onClick={() => setMobileMenuOpen(false)}
            >
              Projects
            </a>
            <a
              href="#experience"
              className="block py-2 text-slate-300 hover:text-blue-400"
              onClick={() => setMobileMenuOpen(false)}
            >
              Experience
            </a>
            <a
              href="#education"
              className="block py-2 text-slate-300 hover:text-blue-400"
              onClick={() => setMobileMenuOpen(false)}
            >
              Education
            </a>
            <a
              href="#contact"
              className="block py-2 text-slate-300 hover:text-blue-400"
              onClick={() => setMobileMenuOpen(false)}
            >
              Contact
            </a>
          </div>
        )}
      </header>

      {/* MAIN SCROLLABLE CONTENT */}
      <div className="relative z-20 pt-28 pb-16">
        {/* 1. HERO SECTION */}
        <section
          id="about"
          className="relative z-10 min-h-[85vh] max-w-6xl mx-auto px-6 flex flex-col justify-center items-center text-center"
        >
          {/* Frosted Glass Status Badge */}
          <div className="glass-pill px-4 py-2 rounded-full text-blue-400 text-xs font-mono mb-8 inline-flex items-center gap-2 shadow-lg">
            <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse shadow-[0_0_8px_rgba(59,130,246,0.8)]" />
            <span>Open for AI/ML Engineering & Research Roles</span>
          </div>

          <h1 className="font-display font-extrabold text-5xl sm:text-7xl lg:text-8xl tracking-tight text-white mb-6 drop-shadow-sm">
            ADHAVAN N
          </h1>

          <h2 className="font-display font-bold text-xl sm:text-3xl text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-300 to-teal-400 max-w-4xl mb-6">
            AI & Machine Learning Engineer | Computer Vision & On-Device AI
          </h2>

          <p className="max-w-3xl text-slate-300 font-mono text-sm sm:text-base leading-relaxed mb-10">
            Building real-time computer vision, synthetic media detection, and privacy-focused on-device AI systems.
          </p>

          {/* Quick Contact Glass Badges */}
          <div className="flex flex-wrap justify-center gap-3 max-w-4xl text-xs font-mono mb-10">
            <a
              href="mailto:adhavan.n2005@gmail.com"
              className="glass-pill px-4 py-2.5 rounded-xl text-slate-300 hover:text-blue-400 transition-all flex items-center gap-2 shadow-md"
            >
              <Mail className="w-4 h-4 text-blue-400" />
              <span>adhavan.n2005@gmail.com</span>
            </a>

            <a
              href="https://github.com/adhav0120"
              target="_blank"
              rel="noopener noreferrer"
              className="glass-pill px-4 py-2.5 rounded-xl text-slate-300 hover:text-indigo-400 transition-all flex items-center gap-2 shadow-md"
            >
              <GithubIcon className="w-4 h-4 text-indigo-400" />
              <span>github.com/adhav0120</span>
            </a>

            <a
              href="https://linkedin.com/in/adhavan-n-a23848206"
              target="_blank"
              rel="noopener noreferrer"
              className="glass-pill px-4 py-2.5 rounded-xl text-slate-300 hover:text-blue-400 transition-all flex items-center gap-2 shadow-md"
            >
              <LinkedinIcon className="w-4 h-4 text-blue-400" />
              <span>linkedin.com/in/adhavan-n-a23848206</span>
            </a>

            <div className="glass-pill px-4 py-2.5 rounded-xl text-slate-300 flex items-center gap-2 shadow-md">
              <MapPin className="w-4 h-4 text-teal-400" />
              <span>Pondicherry, India</span>
            </div>
          </div>

          {/* Hero Action CTAs */}
          <div className="flex flex-wrap justify-center gap-4 text-xs font-mono">
            <a
              href="#projects"
              className="px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold transition-all shadow-xl shadow-blue-900/50 flex items-center gap-2 border-t border-white/30 hover:scale-105"
            >
              <Sparkles className="w-4 h-4" />
              <span>View Projects</span>
            </a>

            <a
              href="/Adhavan-Resume.pdf"
              target="_blank"
              download="Adhavan-Resume.pdf"
              className="px-6 py-3.5 rounded-xl glass-panel text-slate-200 hover:text-blue-400 font-bold transition-all flex items-center gap-2 shadow-xl hover:scale-105"
            >
              <FileText className="w-4 h-4 text-blue-400" />
              <span>Download Resume</span>
            </a>

            <a
              href="#contact"
              className="px-5 py-3.5 rounded-xl glass-panel text-slate-300 hover:text-blue-400 transition-all flex items-center gap-2 shadow-xl hover:scale-105"
            >
              <MessageSquare className="w-4 h-4 text-teal-400" />
              <span>Get In Touch</span>
            </a>
          </div>
        </section>

        {/* 2. TECHNICAL SKILLS SECTION */}
        <section id="skills" className="max-w-6xl mx-auto px-6 py-20">
          <div className="glass-panel p-6 sm:p-8 rounded-2xl mb-10 shadow-2xl">
            <div className="flex items-center gap-2 text-xs font-mono text-blue-400 uppercase tracking-wider mb-2">
              <Code2 className="w-4 h-4" />
              <span>Technical Matrix</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mb-3">
              Specialized Skill Stack
            </h2>
            <p className="text-slate-300 font-mono text-sm max-w-2xl">
              Core technical competencies across deep learning architectures, real-time computer vision pipelines, on-device mobile AI deployment, and database systems.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Category 1: AI & Deep Learning */}
            <div className="glass-panel p-6 rounded-2xl glass-panel-hover space-y-4 shadow-xl">
              <div className="flex items-center gap-3 border-b border-white/10 pb-3">
                <div className="w-10 h-10 rounded-xl bg-blue-500/15 border border-blue-400/30 flex items-center justify-center text-blue-400 shadow-inner">
                  <Brain className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display text-base font-bold text-white">AI & Deep Learning</h3>
                  <span className="text-[10px] text-slate-400 font-mono">Neural Models & CV</span>
                </div>
              </div>

              <div className="space-y-3">
                {[
                  { name: "Computer Vision", level: 96 },
                  { name: "Transformer Architectures", level: 92 },
                  { name: "Synthetic Media Analysis", level: 95 },
                  { name: "Deep Learning & PyTorch", level: 94 },
                ].map((sk) => (
                  <div key={sk.name} className="space-y-1.5">
                    <div className="flex justify-between text-xs font-mono">
                      <span className="text-slate-300">{sk.name}</span>
                      <span className="text-blue-400 font-bold">{sk.level}%</span>
                    </div>
                    <div className="h-2 w-full bg-slate-950/80 rounded-full overflow-hidden border border-white/10 p-0.5">
                      <div
                        className="h-full bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full shadow-[0_0_10px_rgba(59,130,246,0.6)]"
                        style={{ width: `${sk.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Category 2: Systems & Deployment */}
            <div className="glass-panel p-6 rounded-2xl glass-panel-hover space-y-4 shadow-xl">
              <div className="flex items-center gap-3 border-b border-white/10 pb-3">
                <div className="w-10 h-10 rounded-xl bg-teal-500/15 border border-teal-400/30 flex items-center justify-center text-teal-400 shadow-inner">
                  <Smartphone className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display text-base font-bold text-white">Systems & Deployment</h3>
                  <span className="text-[10px] text-slate-400 font-mono">Edge & Real-Time</span>
                </div>
              </div>

              <div className="space-y-3">
                {[
                  { name: "On-Device Mobile AI", level: 94 },
                  { name: "Real-Time AI Pipelines", level: 90 },
                  { name: "TFLite & ONNX Optimization", level: 91 },
                  { name: "Data Science & Analytics", level: 93 },
                ].map((sk) => (
                  <div key={sk.name} className="space-y-1.5">
                    <div className="flex justify-between text-xs font-mono">
                      <span className="text-slate-300">{sk.name}</span>
                      <span className="text-teal-400 font-bold">{sk.level}%</span>
                    </div>
                    <div className="h-2 w-full bg-slate-950/80 rounded-full overflow-hidden border border-white/10 p-0.5">
                      <div
                        className="h-full bg-gradient-to-r from-teal-500 to-emerald-500 rounded-full shadow-[0_0_10px_rgba(20,184,166,0.6)]"
                        style={{ width: `${sk.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Category 3: Languages & DBs */}
            <div className="glass-panel p-6 rounded-2xl glass-panel-hover space-y-4 shadow-xl">
              <div className="flex items-center gap-3 border-b border-white/10 pb-3">
                <div className="w-10 h-10 rounded-xl bg-indigo-500/15 border border-indigo-400/30 flex items-center justify-center text-indigo-400 shadow-inner">
                  <Database className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display text-base font-bold text-white">Languages & Databases</h3>
                  <span className="text-[10px] text-slate-400 font-mono">Core Development</span>
                </div>
              </div>

              <div className="space-y-3">
                {[
                  { name: "Python", level: 98 },
                  { name: "SQL & MySQL", level: 92 },
                  { name: "C / C++ Foundations", level: 85 },
                  { name: "HTML5 / CSS3", level: 90 },
                ].map((sk) => (
                  <div key={sk.name} className="space-y-1.5">
                    <div className="flex justify-between text-xs font-mono">
                      <span className="text-slate-300">{sk.name}</span>
                      <span className="text-indigo-400 font-bold">{sk.level}%</span>
                    </div>
                    <div className="h-2 w-full bg-slate-950/80 rounded-full overflow-hidden border border-white/10 p-0.5">
                      <div
                        className="h-full bg-gradient-to-r from-indigo-500 to-blue-500 rounded-full shadow-[0_0_10px_rgba(99,102,241,0.6)]"
                        style={{ width: `${sk.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Category 4: Tools */}
            <div className="glass-panel p-6 rounded-2xl glass-panel-hover space-y-4 shadow-xl">
              <div className="flex items-center gap-3 border-b border-white/10 pb-3">
                <div className="w-10 h-10 rounded-xl bg-slate-700/20 border border-slate-600/40 flex items-center justify-center text-slate-300 shadow-inner">
                  <Terminal className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display text-base font-bold text-white">Developer Tools</h3>
                  <span className="text-[10px] text-slate-400 font-mono">Environments & Git</span>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 pt-1">
                {[
                  "Android Studio",
                  "Visual Studio Code",
                  "Git & GitHub",
                  "Jupyter Notebooks",
                  "OpenCV & Scikit-Learn",
                ].map((s) => (
                  <span
                    key={s}
                    className="px-3 py-1.5 rounded-xl text-xs glass-pill text-slate-200 font-mono shadow-sm"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>

            {/* Category 5: Certifications */}
            <div className="glass-panel p-6 rounded-2xl glass-panel-hover space-y-4 md:col-span-2 lg:col-span-2 shadow-xl">
              <div className="flex items-center gap-3 border-b border-white/10 pb-3">
                <div className="w-10 h-10 rounded-xl bg-blue-500/15 border border-blue-400/30 flex items-center justify-center text-blue-400 shadow-inner">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display text-base font-bold text-white">Certifications & Credentials</h3>
                  <span className="text-[10px] text-slate-400 font-mono">Verified Technical Qualifications</span>
                </div>
              </div>
              <div className="flex flex-wrap gap-3 pt-1">
                <div className="px-4 py-2.5 rounded-xl glass-pill text-slate-200 text-xs font-mono flex items-center gap-2 shadow-sm">
                  <ShieldCheck className="w-4 h-4 text-blue-400" />
                  <span>AWS Certified</span>
                </div>
                <div className="px-4 py-2.5 rounded-xl glass-pill text-slate-200 text-xs font-mono flex items-center gap-2 shadow-sm">
                  <Database className="w-4 h-4 text-teal-400" />
                  <span>MongoDB Certification</span>
                </div>
                <div className="px-4 py-2.5 rounded-xl glass-pill text-slate-200 text-xs font-mono flex items-center gap-2 shadow-sm">
                  <CheckCircle2 className="w-4 h-4 text-indigo-400" />
                  <span>IT Specialist - Databases</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. FLAGSHIP PROJECTS SECTION */}
        <section id="projects" className="max-w-6xl mx-auto px-6 py-20">
          <div className="glass-panel p-6 sm:p-8 rounded-2xl mb-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-2xl">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono text-blue-400 uppercase tracking-wider mb-2">
                <Layers className="w-4 h-4" />
                <span>Engineering Portfolio</span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mb-2">
                Featured Projects
              </h2>
              <p className="text-slate-300 font-mono text-sm max-w-2xl">
                Production-ready AI systems spanning multi-modal synthetic media detection, privacy-preserving mobile inference, and spatial queue telemetry.
              </p>
            </div>

            {/* Filter Pills */}
            <div className="flex flex-wrap gap-2 text-xs font-mono">
              {[
                { id: "all", label: "All Projects" },
                { id: "synthetic", label: "Synthetic AI" },
                { id: "ondevice", label: "On-Device AI" },
                { id: "vision", label: "Computer Vision" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setProjectCategory(tab.id)}
                  className={`px-4 py-2 rounded-xl transition-all ${
                    projectCategory === tab.id
                      ? "bg-blue-600 text-white font-bold shadow-lg shadow-blue-900/50 border-t border-white/30"
                      : "glass-pill text-slate-300 hover:text-white"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredProjects.map((p) => (
              <div
                key={p.id}
                className="glass-panel p-7 rounded-2xl glass-panel-hover flex flex-col justify-between space-y-6 shadow-xl"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-blue-400 font-bold">{p.category}</span>
                    <span className="text-slate-400">2026</span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-white leading-snug hover:text-blue-400 transition-colors">
                    {p.title}
                  </h3>
                  <p className="text-slate-300 text-xs sm:text-sm font-mono leading-relaxed">
                    {p.description}
                  </p>
                </div>

                <div className="space-y-4">
                  {/* Performance Metrics Grid */}
                  <div className="grid grid-cols-3 gap-2 bg-slate-950/60 p-3.5 rounded-xl border border-white/10 text-center backdrop-blur-md">
                    {p.metrics.map((m) => (
                      <div key={m.name}>
                        <span className="block text-[10px] text-slate-400 font-mono">{m.name}</span>
                        <span className="block text-xs font-display font-bold text-blue-400">{m.value}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {p.stack.map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-1 rounded-lg text-[11px] glass-pill text-slate-300 font-mono"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-2 pt-1">
                    <button
                      onClick={() => setSelectedProject(p)}
                      className="flex-1 py-3 rounded-xl bg-blue-500/15 text-blue-300 border border-blue-400/30 font-mono text-xs font-bold hover:bg-blue-600 hover:text-white transition-all flex items-center justify-center gap-2 shadow-md"
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span>Inspect Architecture Details</span>
                    </button>
                    {p.repoUrl && (
                      <a
                        href={p.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3.5 py-3 rounded-xl bg-blue-600/20 hover:bg-blue-600 text-blue-300 hover:text-white border border-blue-400/30 font-mono text-xs font-bold transition-all flex items-center justify-center gap-1.5 shadow-md group/btn"
                        title="View GitHub Repository"
                      >
                        <GithubIcon className="w-4 h-4 text-blue-400 group-hover/btn:text-white transition-colors" />
                        <span className="hidden sm:inline">Repo</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 4. EXPERIENCE & INTERNSHIPS SECTION */}
        <section id="experience" className="max-w-6xl mx-auto px-6 py-20">
          <div className="glass-panel p-6 sm:p-8 rounded-2xl mb-12 shadow-2xl">
            <div className="flex items-center gap-2 text-xs font-mono text-blue-400 uppercase tracking-wider mb-2">
              <Briefcase className="w-4 h-4" />
              <span>Career Trajectory</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mb-3">
              Internships & Work Experience
            </h2>
            <p className="text-slate-300 font-mono text-sm max-w-2xl">
              Hands-on artificial intelligence, computer vision, data science, and machine learning industry internships.
            </p>
          </div>

          <div className="relative border-l-2 border-blue-500/30 ml-4 sm:ml-8 space-y-12">
            {/* Timeline 1 */}
            <div className="relative pl-6 sm:pl-10 group">
              <div className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-[#090d16] border-2 border-blue-400 group-hover:scale-125 group-hover:bg-blue-500 shadow-[0_0_12px_rgba(59,130,246,0.8)] transition-all" />
              <div className="glass-panel p-6 rounded-2xl glass-panel-hover space-y-3 shadow-xl">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-xs font-mono">
                  <span className="text-blue-400 font-bold text-sm">
                    CodSoft
                  </span>
                  <span className="px-3 py-1 rounded-xl glass-pill text-blue-400 w-fit">
                    July 2026
                  </span>
                </div>
                <h3 className="font-display text-lg font-bold text-white">
                  Artificial Intelligence Intern
                </h3>
                <p className="text-slate-300 text-xs sm:text-sm font-mono leading-relaxed">
                  Developed NLP, Computer Vision, and Game AI workflows. Built robust end-to-end data preparation, model training, and performance evaluation pipelines.
                </p>
              </div>
            </div>

            {/* Timeline 2 */}
            <div className="relative pl-6 sm:pl-10 group">
              <div className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-[#090d16] border-2 border-teal-400 group-hover:scale-125 group-hover:bg-teal-500 shadow-[0_0_12px_rgba(20,184,166,0.8)] transition-all" />
              <div className="glass-panel p-6 rounded-2xl glass-panel-hover space-y-3 shadow-xl">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-xs font-mono">
                  <span className="text-teal-400 font-bold text-sm">
                    Codveda Technologies
                  </span>
                  <span className="px-3 py-1 rounded-xl glass-pill text-teal-400 w-fit">
                    July 2026
                  </span>
                </div>
                <h3 className="font-display text-lg font-bold text-white">
                  Machine Learning Intern
                </h3>
                <p className="text-slate-300 text-xs sm:text-sm font-mono leading-relaxed">
                  Engineered data preprocessing modules, trained classification and regression models, and performed technical performance analysis.
                </p>
              </div>
            </div>

            {/* Timeline 3 */}
            <div className="relative pl-6 sm:pl-10 group">
              <div className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-[#090d16] border-2 border-indigo-400 group-hover:scale-125 group-hover:bg-indigo-500 shadow-[0_0_12px_rgba(99,102,241,0.8)] transition-all" />
              <div className="glass-panel p-6 rounded-2xl glass-panel-hover space-y-3 shadow-xl">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-xs font-mono">
                  <span className="text-indigo-400 font-bold text-sm">
                    Zidio Development
                  </span>
                  <span className="px-3 py-1 rounded-xl glass-pill text-indigo-400 w-fit">
                    August 2026
                  </span>
                </div>
                <h3 className="font-display text-lg font-bold text-white">
                  Data Science & Analytics Intern
                </h3>
                <p className="text-slate-300 text-xs sm:text-sm font-mono leading-relaxed">
                  Executed Exploratory Data Analysis (EDA), established automated data visualization pipelines, and delivered Python-based predictive analytics.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 5. EDUCATION SECTION */}
        <section id="education" className="max-w-6xl mx-auto px-6 py-20">
          <div className="glass-panel p-8 rounded-2xl glass-panel-hover flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-2xl">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs font-mono text-blue-400 uppercase tracking-wider">
                <GraduationCap className="w-4 h-4" />
                <span>Academic Standing</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
                Manakula Vinayagar Institute of Technology
              </h2>
              <p className="text-slate-300 text-sm font-mono">
                Bachelor of Technology (B.Tech) in Artificial Intelligence & Machine Learning (2023 – 2027)
              </p>
              <p className="text-xs text-slate-400 font-mono">
                Pondicherry, India
              </p>
            </div>

            <div className="glass-panel px-7 py-5 rounded-2xl text-center w-full md:w-auto shadow-xl">
              <span className="block text-[10px] text-slate-400 font-mono uppercase tracking-wider mb-1">
                Cumulative GPA
              </span>
              <span className="font-display font-extrabold text-4xl text-blue-400 drop-shadow-sm">
                7.63
              </span>
              <span className="block text-[10px] text-slate-400 font-mono mt-1">
                / 10.0 Scale
              </span>
            </div>
          </div>
        </section>

        {/* 6. DEDICATED PROFESSIONAL CONTACT SECTION */}
        <section id="contact" className="max-w-5xl mx-auto px-6 py-20">
          <div className="glass-panel p-8 sm:p-10 rounded-2xl shadow-2xl space-y-8">
            <div className="border-b border-white/10 pb-6 text-center sm:text-left">
              <div className="inline-flex items-center gap-2 text-xs font-mono text-blue-400 uppercase tracking-wider mb-2 px-3.5 py-1.5 rounded-full glass-pill shadow-sm">
                <Send className="w-3.5 h-3.5" />
                <span>Get In Touch</span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mb-2">
                Contact & Professional Inquiry
              </h2>
              <p className="text-slate-300 font-mono text-sm max-w-2xl">
                Have a project idea, job opportunity, or technical collaboration in mind? Feel free to reach out directly through the form below or via any official channel.
              </p>
            </div>

            {/* Direct Contact Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {/* Card 1: Email */}
              <div className="glass-panel p-5 rounded-2xl glass-panel-hover space-y-2 shadow-md">
                <div className="flex items-center justify-between">
                  <div className="w-9 h-9 rounded-xl bg-blue-500/15 border border-blue-400/30 flex items-center justify-center text-blue-400 shadow-inner">
                    <Mail className="w-4 h-4" />
                  </div>
                  <button
                    onClick={handleCopyEmail}
                    title="Copy Email Address"
                    className="text-slate-400 hover:text-white p-1 transition-colors"
                  >
                    {copiedEmail ? (
                      <Check className="w-4 h-4 text-emerald-400" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>
                <span className="block text-[11px] text-slate-400 font-mono">Email Address</span>
                <a
                  href="mailto:adhavan.n2005@gmail.com"
                  className="block text-xs font-mono font-bold text-white hover:text-blue-400 truncate"
                >
                  adhavan.n2005@gmail.com
                </a>
              </div>

              {/* Card 2: LinkedIn */}
              <a
                href="https://linkedin.com/in/adhavan-n-a23848206"
                target="_blank"
                rel="noopener noreferrer"
                className="glass-panel p-5 rounded-2xl glass-panel-hover space-y-2 group shadow-md"
              >
                <div className="flex items-center justify-between">
                  <div className="w-9 h-9 rounded-xl bg-blue-500/15 border border-blue-400/30 flex items-center justify-center text-blue-400 shadow-inner">
                    <LinkedinIcon className="w-4 h-4" />
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-blue-400 transition-colors" />
                </div>
                <span className="block text-[11px] text-slate-400 font-mono">LinkedIn Profile</span>
                <span className="block text-xs font-mono font-bold text-white group-hover:text-blue-400 truncate">
                  adhavan-n-a23848206
                </span>
              </a>

              {/* Card 3: GitHub */}
              <a
                href="https://github.com/adhav0120"
                target="_blank"
                rel="noopener noreferrer"
                className="glass-panel p-5 rounded-2xl glass-panel-hover space-y-2 group shadow-md"
              >
                <div className="flex items-center justify-between">
                  <div className="w-9 h-9 rounded-xl bg-indigo-500/15 border border-indigo-400/30 flex items-center justify-center text-indigo-400 shadow-inner">
                    <GithubIcon className="w-4 h-4" />
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-indigo-400 transition-colors" />
                </div>
                <span className="block text-[11px] text-slate-400 font-mono">GitHub Profile</span>
                <span className="block text-xs font-mono font-bold text-white group-hover:text-indigo-400 truncate">
                  adhav0120
                </span>
              </a>

              {/* Card 4: Location */}
              <div className="glass-panel p-5 rounded-2xl space-y-2 shadow-md">
                <div className="w-9 h-9 rounded-xl bg-teal-500/15 border border-teal-400/30 flex items-center justify-center text-teal-400 shadow-inner">
                  <MapPin className="w-4 h-4" />
                </div>
                <span className="block text-[11px] text-slate-400 font-mono">Current Location</span>
                <span className="block text-xs font-mono font-bold text-white truncate">
                  Pondicherry, India
                </span>
              </div>
            </div>

            {/* Executive Glass Form */}
            <form onSubmit={handleContactSubmit} className="space-y-5 pt-2">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-mono text-slate-300 mb-1.5 uppercase font-medium">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    placeholder="e.g. Sarah Jenkins"
                    className="w-full glass-input rounded-xl px-4 py-3 text-xs font-mono text-white placeholder:text-slate-500 focus:outline-none transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-slate-300 mb-1.5 uppercase font-medium">
                    Your Email
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    placeholder="e.g. sarah@company.com"
                    className="w-full glass-input rounded-xl px-4 py-3 text-xs font-mono text-white placeholder:text-slate-500 focus:outline-none transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono text-slate-300 mb-1.5 uppercase font-medium">
                  Subject / Topic
                </label>
                <input
                  type="text"
                  required
                  value={formData.subject}
                  onChange={(e) =>
                    setFormData({ ...formData, subject: e.target.value })
                  }
                  placeholder="e.g. AI Engineering Collaboration Opportunity"
                  className="w-full glass-input rounded-xl px-4 py-3 text-xs font-mono text-white placeholder:text-slate-500 focus:outline-none transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-slate-300 mb-1.5 uppercase font-medium">
                  Message
                </label>
                <textarea
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  placeholder="Please describe your project, inquiry, or timeline requirements..."
                  className="w-full glass-input rounded-xl px-4 py-3 text-xs font-mono text-white placeholder:text-slate-500 focus:outline-none transition-all resize-none"
                />
              </div>

              {contactStatus && (
                <div className="p-4 glass-panel rounded-xl text-xs font-mono text-blue-300 shadow-md">
                  {contactStatus}
                </div>
              )}

              <button
                type="submit"
                className="w-full py-4 bg-blue-600 hover:bg-blue-500 text-white font-mono font-bold text-xs rounded-xl transition-all flex items-center justify-center gap-2 shadow-xl shadow-blue-900/50 border-t border-white/25 hover:scale-[1.01]"
              >
                <Send className="w-4 h-4" />
                <span>Send Message</span>
              </button>
            </form>
          </div>
        </section>
      </div>

      {/* FOOTER */}
      <footer className="relative z-20 border-t border-white/10 bg-[#090d16]/80 backdrop-blur-md py-8 text-center text-xs font-mono text-slate-400">
        <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            © 2026 ADHAVAN N. All Rights Reserved. Engineered for High-Performance AI.
          </div>

          <div className="flex items-center gap-5 text-slate-300">
            <a
              href="https://github.com/adhav0120"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-blue-400 transition-colors"
            >
              GitHub
            </a>
            <a
              href="https://linkedin.com/in/adhavan-n-a23848206"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-blue-400 transition-colors"
            >
              LinkedIn
            </a>
            <a
              href="mailto:adhavan.n2005@gmail.com"
              className="hover:text-blue-400 transition-colors"
            >
              Email
            </a>
            <a href="#" className="hover:text-white transition-colors">
              [Top ↑]
            </a>
          </div>
        </div>
      </footer>

      {/* DETAILED ARCHITECTURE MODAL */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/80 backdrop-blur-md">
          <div className="w-full max-w-2xl glass-panel p-8 rounded-2xl relative space-y-5 shadow-2xl">
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white p-1 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="text-xs font-mono text-blue-400 font-bold">
              {selectedProject.category}
            </div>
            <h3 className="font-display text-2xl font-bold text-white">
              {selectedProject.title}
            </h3>
            <p className="text-slate-300 font-mono text-sm leading-relaxed">
              {selectedProject.description}
            </p>

            <div className="glass-panel p-4 rounded-xl space-y-2">
              <span className="text-xs font-mono font-bold text-blue-400 uppercase">System Architecture Overview</span>
              <p className="text-xs font-mono text-slate-300 leading-relaxed">
                {selectedProject.architectureDetails}
              </p>
            </div>

            <div className="grid grid-cols-3 gap-2 bg-slate-950/60 p-3 rounded-xl border border-white/10 text-center backdrop-blur-md">
              {selectedProject.metrics.map((m) => (
                <div key={m.name}>
                  <span className="block text-[10px] text-slate-400 font-mono">{m.name}</span>
                  <span className="block text-sm font-display font-bold text-blue-400">{m.value}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-2 pt-2">
              {selectedProject.stack.map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-1 rounded-lg text-xs glass-pill text-slate-300 font-mono"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="pt-4 border-t border-white/10 flex justify-end gap-3 font-mono text-xs">
              <button
                onClick={() => setSelectedProject(null)}
                className="px-4 py-2 rounded-xl glass-panel text-slate-300 hover:text-white"
              >
                Close
              </button>
              <a
                href={selectedProject.repoUrl || "https://github.com/adhav0120"}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-xl bg-blue-600 text-white font-bold hover:bg-blue-500 flex items-center gap-2 border-t border-white/20 shadow-md"
              >
                <GithubIcon className="w-4 h-4" />
                <span>View Repository</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
