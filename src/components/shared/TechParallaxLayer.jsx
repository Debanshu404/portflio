import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Code2, Terminal, Cpu, Database, Sparkles, Layers, Box, Globe, ShieldCheck, Binary, Activity, Network } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

/**
 * Continuous Tech Parallax Background
 * 
 * Provides an interconnected, visible tech-inspired background with multi-plane depth
 * with first-class Light Mode & Dark Mode support.
 */
export function TechParallaxLayer() {
  const containerRef = useRef(null);
  const deepGridRef = useRef(null);
  const circuitTrackRef = useRef(null);
  const telemetryTrackRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion || !containerRef.current) return;

    const ctx = gsap.context(() => {
      // 1. Deep Grid Layer (~0.12x scroll speed)
      gsap.to(deepGridRef.current, {
        yPercent: -15,
        ease: "none",
        scrollTrigger: {
          trigger: document.body,
          start: "top top",
          end: "bottom bottom",
          scrub: 1.5,
        },
      });

      // 2. Circuit Matrix & Watermark Layer (~0.35x scroll speed)
      gsap.to(circuitTrackRef.current, {
        yPercent: -40,
        ease: "none",
        scrollTrigger: {
          trigger: document.body,
          start: "top top",
          end: "bottom bottom",
          scrub: 1,
        },
      });

      // 3. Fast Telemetry & Floating Badges (~0.65x scroll speed)
      gsap.to(telemetryTrackRef.current, {
        yPercent: -70,
        ease: "none",
        scrollTrigger: {
          trigger: document.body,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.6,
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={containerRef}
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
      aria-hidden="true"
    >
      {/* ========================================================================= */}
      {/* 1. DEEP BASE: Interactive Blueprint Dot-Grid & Warm Ambient Color Waves   */}
      {/* ========================================================================= */}
      <div
        ref={deepGridRef}
        className="absolute inset-0 h-[130%] w-full will-change-transform"
      >
        {/* Dynamic Blueprint Dot Matrix (Light & Dark Mode) */}
        <div
          className="absolute inset-0 opacity-40 dark:opacity-20 block dark:hidden"
          style={{
            backgroundImage: `radial-gradient(circle, rgba(0, 0, 0, 0.12) 1.2px, transparent 1.2px)`,
            backgroundSize: "32px 32px",
          }}
        />
        <div
          className="absolute inset-0 opacity-20 hidden dark:block"
          style={{
            backgroundImage: `radial-gradient(circle, rgba(255, 255, 255, 0.15) 1.2px, transparent 1.2px)`,
            backgroundSize: "32px 32px",
          }}
        />

        {/* Ambient Burnt-Orange Aurora Orb in Hero / Top */}
        <div
          className="absolute top-[8%] left-[15%] w-[650px] h-[450px] rounded-full opacity-35 dark:opacity-25 filter blur-[100px]"
          style={{
            background: "radial-gradient(circle, rgba(225, 96, 42, 0.35) 0%, rgba(225, 96, 42, 0) 70%)",
          }}
        />

        {/* Ambient Warm Charcoal / Soft Orange Aurora Orb in Matrix / Mid */}
        <div
          className="absolute top-[45%] right-[10%] w-[700px] h-[500px] rounded-full opacity-25 dark:opacity-20 filter blur-[110px]"
          style={{
            background: "radial-gradient(circle, rgba(225, 96, 42, 0.25) 0%, rgba(225, 96, 42, 0) 70%)",
          }}
        />

        {/* Ambient Warm Golden Orb in Works / Bottom */}
        <div
          className="absolute top-[75%] left-[10%] w-[600px] h-[450px] rounded-full opacity-25 dark:opacity-20 filter blur-[100px]"
          style={{
            background: "radial-gradient(circle, rgba(225, 96, 42, 0.25) 0%, rgba(225, 96, 42, 0) 70%)",
          }}
        />
      </div>

      {/* ========================================================================= */}
      {/* 2. CIRCUIT MATRIX: SVG Tracks, Coordinate Crosshairs & Code Watermarks    */}
      {/* ========================================================================= */}
      <div
        ref={circuitTrackRef}
        className="absolute inset-0 h-[155%] w-full will-change-transform font-mono"
      >
        {/* SVG Circuit Lines & Connection Nodes (Valid Numeric Coordinates in ViewBox) */}
        <svg
          className="absolute inset-0 w-full h-full opacity-25 dark:opacity-20"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1440 2800"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="orangeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#E1602A" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#E1602A" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Top Hero Connection Spine */}
          <path d="M 80,120 L 80,450 L 220,550" fill="none" stroke="url(#orangeGrad)" strokeWidth="1.5" strokeDasharray="6,6" />
          <circle cx="80" cy="120" r="4" fill="#E1602A" />
          <circle cx="220" cy="550" r="3" fill="#E1602A" />

          {/* Mid Section Circuit Spine (Numeric coordinates) */}
          <path d="M 1320,700 L 1320,1200 L 1180,1350" fill="none" stroke="url(#orangeGrad)" strokeWidth="1.5" strokeDasharray="4,4" />
          <circle cx="1320" cy="700" r="4" fill="#E1602A" />
          <circle cx="1180" cy="1350" r="3" fill="#E1602A" />

          {/* Lower Section Circuit Spine */}
          <path d="M 120,1600 L 120,2200 L 260,2350" fill="none" stroke="url(#orangeGrad)" strokeWidth="1.5" strokeDasharray="6,6" />
          <circle cx="120" cy="1600" r="4" fill="#E1602A" />
          <circle cx="260" cy="2350" r="3" fill="#E1602A" />
        </svg>

        {/* Giant Subtle Background Watermarks */}
        <div className="absolute top-[12%] right-[8%] font-black text-6xl md:text-8xl text-black/[0.04] dark:text-white/[0.04] select-none uppercase tracking-widest font-display">
          FULL_STACK
        </div>
        <div className="absolute top-[38%] left-[5%] font-black text-6xl md:text-8xl text-black/[0.04] dark:text-white/[0.04] select-none uppercase tracking-widest font-display">
          MERN_MATRIX
        </div>
        <div className="absolute top-[65%] right-[6%] font-black text-6xl md:text-8xl text-black/[0.04] dark:text-white/[0.04] select-none uppercase tracking-widest font-display">
          PRODUCTION
        </div>
        <div className="absolute top-[88%] left-[8%] font-black text-6xl md:text-8xl text-black/[0.04] dark:text-white/[0.04] select-none uppercase tracking-widest font-display">
          HANDSHAKE
        </div>

        {/* Precision Coordinate Markers */}
        <div className="absolute top-[16%] left-[6%] text-[10px] text-zinc-400 dark:text-zinc-600 font-medium">
          [ LAT: 20.2961° N // LON: 85.8245° E ]
        </div>
        <div className="absolute top-[42%] right-[7%] text-[10px] text-zinc-400 dark:text-zinc-600 font-medium">
          [ SYS: MERN_CLUSTER // STATUS: ACTIVE ]
        </div>
        <div className="absolute top-[72%] left-[8%] text-[10px] text-zinc-400 dark:text-zinc-600 font-medium">
          [ PIPELINE: BUILD_VERIFIED // 0 errors ]
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 3. TELEMETRY & FLOATING TOKENS: Interactive Depth Pills (Fast Layer)     */}
      {/* ========================================================================= */}
      <div
        ref={telemetryTrackRef}
        className="absolute inset-0 h-[180%] w-full will-change-transform font-mono text-xs"
      >
        {/* Floating Developer Telemetry Badge (Hero -> About) */}
        <div className="absolute top-[20%] right-[6%] hidden lg:flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-white/90 dark:bg-zinc-900/90 border border-black/10 dark:border-white/15 shadow-card backdrop-blur-md text-zinc-800 dark:text-zinc-200">
          <span className="flex h-2 w-2 rounded-full bg-[#E1602A] animate-pulse" />
          <span className="font-sans text-xs font-semibold">Node.js V20 · React 18</span>
        </div>

        {/* Floating Metric Token (About -> Matrix) */}
        <div className="absolute top-[35%] left-[5%] hidden lg:flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-white/90 dark:bg-zinc-900/90 border border-black/10 dark:border-white/15 shadow-card backdrop-blur-md text-zinc-800 dark:text-zinc-200">
          <Activity className="h-3.5 w-3.5 text-[#E1602A]" />
          <span className="font-sans text-xs font-semibold">Torq Designs // 100% UI Fidelity</span>
        </div>

        {/* Floating PageSpeed Pill (Matrix -> Works) */}
        <div className="absolute top-[55%] right-[5%] hidden lg:flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-white/90 dark:bg-zinc-900/90 border border-black/10 dark:border-white/15 shadow-card backdrop-blur-md text-zinc-800 dark:text-zinc-200">
          <Sparkles className="h-3.5 w-3.5 text-[#E1602A]" />
          <span className="font-sans text-xs font-semibold">95+ PageSpeed Optimized</span>
        </div>

        {/* Floating Availability Pill (Works -> Contact) */}
        <div className="absolute top-[80%] left-[6%] hidden lg:flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-white/90 dark:bg-zinc-900/90 border border-black/10 dark:border-white/15 shadow-card backdrop-blur-md text-zinc-800 dark:text-zinc-200">
          <Network className="h-3.5 w-3.5 text-[#E1602A]" />
          <span className="font-sans text-xs font-semibold">Open for Roles & Projects</span>
        </div>

        {/* Micro-crosshairs & Floating Bracket Tokens */}
        <span className="absolute top-[10%] left-[30%] select-none font-bold text-[#E1602A]">+</span>
        <span className="absolute top-[25%] right-[25%] select-none text-zinc-400 dark:text-zinc-600 font-bold">&lt;/&gt;</span>
        <span className="absolute top-[48%] left-[20%] select-none font-bold text-[#E1602A]">+</span>
        <span className="absolute top-[62%] right-[30%] select-none text-zinc-400 dark:text-zinc-600 font-bold">{`{ }`}</span>
        <span className="absolute top-[85%] left-[25%] select-none font-bold text-[#E1602A]">+</span>
      </div>
    </div>
  );
}

export default TechParallaxLayer;
