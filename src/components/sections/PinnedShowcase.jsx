import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { 
  Code2, 
  Terminal, 
  Cpu, 
  Layers, 
  Sparkles, 
  Briefcase, 
  Zap, 
  CheckCircle2, 
  ExternalLink,
  ShieldCheck,
  Activity,
  Network,
  ChevronDown
} from "lucide-react";
import { Badge } from "@/components/ui/badge";

gsap.registerPlugin(ScrollTrigger);

export function PinnedShowcase() {
  const containerRef = useRef(null);
  const pinTriggerRef = useRef(null);
  const centerpieceRef = useRef(null);
  const orbitRingRef = useRef(null);
  
  // Giant background text refs
  const textBuildRef = useRef(null);
  const textDesignRef = useRef(null);
  const textScaleRef = useRef(null);
  
  // Side panel refs
  const panel1Ref = useRef(null);
  const panel2Ref = useRef(null);
  const panel3Ref = useRef(null);
  
  // Floating badges refs
  const badge1Ref = useRef(null);
  const badge2Ref = useRef(null);
  const badge3Ref = useRef(null);

  const [activeChapter, setActiveChapter] = useState(1);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!pinTriggerRef.current) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      // DESKTOP: Master GSAP Scroll-Pinned Sequence
      mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
        // Continuous Slow Orbit Rotation
        gsap.to(orbitRingRef.current, {
          rotateZ: 360,
          duration: 45,
          repeat: -1,
          ease: "none",
        });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: pinTriggerRef.current,
            start: "top top",
            end: "+=2800",
            pin: true,
            pinSpacing: true,
            scrub: 1,
            anticipatePin: 1,
            onUpdate: (self) => {
              const p = self.progress;
              if (p < 0.33) setActiveChapter(1);
              else if (p < 0.66) setActiveChapter(2);
              else setActiveChapter(3);
            },
          },
        });

        // CHAPTER 1 -> CHAPTER 2 TRANSITION
        tl.to(
          centerpieceRef.current,
          {
            rotateY: -5,
            rotateX: 3,
            scale: 1.03,
            duration: 2,
            ease: "power1.inOut",
          },
          0
        )
          .to(textBuildRef.current, { opacity: 0, y: -90, scale: 0.95, duration: 1.4, ease: "power2.in" }, 0.4)
          .fromTo(
            textDesignRef.current,
            { opacity: 0, y: 90, scale: 1.05 },
            { opacity: 0.55, y: 0, scale: 1, duration: 1.4, ease: "power2.out" },
            1.0
          )
          .to(panel1Ref.current, { opacity: 0, x: -140, scale: 0.9, duration: 1.4, ease: "power2.in" }, 0.4)
          .fromTo(panel2Ref.current, { opacity: 0, x: 140, scale: 0.9 }, { opacity: 1, x: 0, scale: 1, duration: 1.4, ease: "power2.out" }, 1.0)
          .to(badge1Ref.current, { x: -70, y: -40, opacity: 0.2, duration: 1.8 }, 0.4)
          .fromTo(badge2Ref.current, { opacity: 0, x: 70, y: 30 }, { opacity: 1, x: 0, y: 0, duration: 1.4 }, 1.0)

          // CHAPTER 2 -> CHAPTER 3 TRANSITION
          .to(
            centerpieceRef.current,
            {
              rotateY: 5,
              rotateX: -2,
              scale: 1.02,
              duration: 2,
              ease: "power1.inOut",
            },
            1.8
          )
          .to(textDesignRef.current, { opacity: 0, y: -90, scale: 0.95, duration: 1.4, ease: "power2.in" }, 2.0)
          .fromTo(
            textScaleRef.current,
            { opacity: 0, y: 90, scale: 1.05 },
            { opacity: 0.55, y: 0, scale: 1, duration: 1.4, ease: "power2.out" },
            2.6
          )
          .to(panel2Ref.current, { opacity: 0, x: 140, scale: 0.9, duration: 1.4, ease: "power2.in" }, 2.0)
          .fromTo(panel3Ref.current, { opacity: 0, x: -140, scale: 0.9 }, { opacity: 1, x: 0, scale: 1, duration: 1.4, ease: "power2.out" }, 2.6)
          .to(badge2Ref.current, { x: 70, y: -40, opacity: 0.2, duration: 1.8 }, 2.0)
          .fromTo(badge3Ref.current, { opacity: 0, x: -60, y: 50 }, { opacity: 1, x: 0, y: 0, duration: 1.4 }, 2.6)

          // FINAL RELEASE
          .to(
            centerpieceRef.current,
            {
              scale: 0.96,
              opacity: 0.9,
              rotateY: 0,
              rotateX: 0,
              duration: 1,
              ease: "power2.inOut",
            },
            3.6
          );
      });

      // MOBILE: Active scroll triggers on each sequence panel
      mm.add("(max-width: 767px)", () => {
        // Centerpiece Console Scroll Entrance
        if (centerpieceRef.current) {
          gsap.fromTo(
            centerpieceRef.current,
            { opacity: 0, y: 40, scale: 0.94 },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.8,
              ease: "power3.out",
              scrollTrigger: {
                trigger: centerpieceRef.current,
                start: "top 85%",
                toggleActions: "play none none none",
              },
            }
          );
        }

        // Panel 1 Scroll Trigger
        if (panel1Ref.current) {
          gsap.fromTo(
            panel1Ref.current,
            { opacity: 0, y: 35, scale: 0.95 },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.7,
              ease: "power2.out",
              scrollTrigger: {
                trigger: panel1Ref.current,
                start: "top 85%",
                onEnter: () => setActiveChapter(1),
                onEnterBack: () => setActiveChapter(1),
              },
            }
          );
        }

        // Panel 2 Scroll Trigger
        if (panel2Ref.current) {
          gsap.fromTo(
            panel2Ref.current,
            { opacity: 0, y: 35, scale: 0.95 },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.7,
              ease: "power2.out",
              scrollTrigger: {
                trigger: panel2Ref.current,
                start: "top 85%",
                onEnter: () => setActiveChapter(2),
                onEnterBack: () => setActiveChapter(2),
              },
            }
          );
        }

        // Panel 3 Scroll Trigger
        if (panel3Ref.current) {
          gsap.fromTo(
            panel3Ref.current,
            { opacity: 0, y: 35, scale: 0.95 },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.7,
              ease: "power2.out",
              scrollTrigger: {
                trigger: panel3Ref.current,
                start: "top 85%",
                onEnter: () => setActiveChapter(3),
                onEnterBack: () => setActiveChapter(3),
              },
            }
          );
        }
      });

      return () => mm.revert();
    }, pinTriggerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} id="showcase" className="relative w-full bg-transparent text-[#111111] dark:text-[#F4F4F5] overflow-hidden border-t border-black/[0.06] dark:border-white/[0.06]">
      
      {/* Pinned / Responsive Viewport Container */}
      <div
        ref={pinTriggerRef}
        className="relative min-h-screen md:h-screen w-full flex flex-col md:flex-row items-center justify-center overflow-hidden px-4 sm:px-8 py-12 md:py-0 select-none"
      >
        {/* Continuous Orbiting Tech Rings Centered Behind Centerpiece (Desktop) */}
        <div
          ref={orbitRingRef}
          className="pointer-events-none absolute h-[600px] w-[600px] sm:h-[720px] sm:w-[720px] rounded-full border border-dashed border-black/[0.08] dark:border-white/10 hidden md:flex items-center justify-center will-change-transform z-0"
          aria-hidden="true"
        >
          <div className="absolute top-0 -translate-y-1/2 flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/90 dark:bg-zinc-900/90 border border-black/10 dark:border-white/15 shadow-sm text-[11px] font-mono text-zinc-700 dark:text-zinc-300">
            <span className="h-1.5 w-1.5 rounded-full bg-[#E1602A]" />
            <span>React.js</span>
          </div>

          <div className="absolute bottom-0 translate-y-1/2 flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/90 dark:bg-zinc-900/90 border border-black/10 dark:border-white/15 shadow-sm text-[11px] font-mono text-zinc-700 dark:text-zinc-300">
            <span className="h-1.5 w-1.5 rounded-full bg-[#E1602A]" />
            <span>Node.js</span>
          </div>

          <div className="absolute left-0 -translate-x-1/2 flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/90 dark:bg-zinc-900/90 border border-black/10 dark:border-white/15 shadow-sm text-[11px] font-mono text-zinc-700 dark:text-zinc-300">
            <span className="h-1.5 w-1.5 rounded-full bg-[#E1602A]" />
            <span>MongoDB</span>
          </div>

          <div className="absolute right-0 translate-x-1/2 flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/90 dark:bg-zinc-900/90 border border-black/10 dark:border-white/15 shadow-sm text-[11px] font-mono text-zinc-700 dark:text-zinc-300">
            <span className="h-1.5 w-1.5 rounded-full bg-[#E1602A]" />
            <span>Express</span>
          </div>
        </div>

        {/* 1. GIANT WATERMARK TEXT LAYER (Desktop) */}
        <div className="pointer-events-none absolute inset-0 z-0 hidden md:flex items-center justify-center font-display font-black text-[25vw] sm:text-[24vw] md:text-[23vw] leading-none uppercase tracking-tighter will-change-[transform,opacity]">
          <span
            ref={textBuildRef}
            className="absolute text-zinc-900/40 dark:text-white/45 select-none tracking-tighter drop-shadow-md"
            style={{ opacity: 0.55 }}
          >
            BUILD
          </span>
          <span
            ref={textDesignRef}
            className="absolute text-zinc-900/40 dark:text-white/45 select-none tracking-tighter drop-shadow-md opacity-0"
          >
            DESIGN
          </span>
          <span
            ref={textScaleRef}
            className="absolute text-zinc-900/40 dark:text-white/45 select-none tracking-tighter drop-shadow-md opacity-0"
          >
            SCALE
          </span>
        </div>

        {/* 2. CHAPTER INDICATOR HEADER */}
        <div className="w-full max-w-6xl mx-auto flex items-center justify-between px-2 pb-6 md:pb-0 md:absolute md:top-8 md:left-8 md:right-8 z-30 pointer-events-none">
          <div className="flex items-center gap-2.5 font-mono text-xs text-[#E1602A]">
            <span className="h-2 w-2 rounded-full bg-[#E1602A] animate-pulse" />
            <span className="font-semibold tracking-wider uppercase text-zinc-800 dark:text-zinc-200">
              SEQUENCE 0{activeChapter} // {activeChapter === 1 ? "CORE ARCHITECTURE" : activeChapter === 2 ? "TORQ INTERNSHIP" : "ENGINEERING OUTCOMES"}
            </span>
          </div>
          <div className="font-mono text-xs text-zinc-400 dark:text-zinc-500 hidden sm:block">
            Scroll to advance chapter →
          </div>
        </div>

        {/* 3. PINNED CENTERPIECE OBJECT (Frosted Glass Translucency) */}
        <div
          ref={centerpieceRef}
          className="relative z-10 w-full max-w-md sm:max-w-lg lg:max-w-xl mx-auto my-6 md:my-0 will-change-transform"
          style={{ transformPerspective: 1000 }}
        >
          <div className="rounded-3xl border border-black/15 dark:border-white/20 bg-white/45 dark:bg-black/40 backdrop-blur-md p-5 sm:p-7 shadow-xl dark:shadow-[0_16px_45px_rgba(0,0,0,0.4)] transition-all text-left">
            
            {/* Terminal Header */}
            <div className="flex items-center justify-between pb-3.5 border-b border-black/10 dark:border-white/10">
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-red-400/90" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/90" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/90" />
                </div>
                <span className="font-mono text-xs text-zinc-800 dark:text-zinc-200 font-bold pl-1.5">
                  debanshu.engine.tsx
                </span>
              </div>

              <div className="flex items-center gap-2">
                <span className="font-mono text-[10px] sm:text-[11px] text-[#E1602A] bg-orange-100/80 dark:bg-[#E1602A]/20 px-2.5 py-0.5 rounded-full border border-[#E1602A]/30 font-bold">
                  {`v2026 // STABLE`}
                </span>
              </div>
            </div>

            {/* Code Body */}
            <div className="py-4 font-mono text-xs sm:text-[13px] leading-relaxed text-zinc-900 dark:text-zinc-100 space-y-1.5 overflow-hidden">
              <div className="text-zinc-500 dark:text-zinc-400 font-semibold">// Live Developer Pipeline</div>
              <div>
                <span className="text-[#E1602A] font-extrabold">const</span>{" "}
                <span className="text-black dark:text-white font-bold">developer</span> = {"{"}
              </div>
              <div className="pl-3 sm:pl-4">
                <span className="text-zinc-600 dark:text-zinc-400 font-medium">name:</span>{" "}
                <span className="text-black dark:text-white font-bold">"Debanshu Pati"</span>,
              </div>
              <div className="pl-3 sm:pl-4">
                <span className="text-zinc-600 dark:text-zinc-400 font-medium">role:</span>{" "}
                <span className="text-[#E1602A] font-bold">"Frontend Intern @ Torq"</span>,
              </div>
              <div className="pl-3 sm:pl-4">
                <span className="text-zinc-600 dark:text-zinc-400 font-medium">stack:</span>{" "}
                <span className="text-zinc-900 dark:text-zinc-100 font-semibold">[ "React", "Node", "MongoDB" ]</span>,
              </div>
              <div className="pl-3 sm:pl-4">
                <span className="text-zinc-600 dark:text-zinc-400 font-medium">fidelity:</span>{" "}
                <span className="text-black dark:text-white font-extrabold">"100% UI Accuracy"</span>,
              </div>
              <div className="pl-3 sm:pl-4">
                <span className="text-zinc-600 dark:text-zinc-400 font-medium">pagespeed:</span>{" "}
                <span className="text-[#E1602A] font-extrabold">95+</span>
              </div>
              <div>{"};"}</div>
            </div>

            {/* Console Action Footer */}
            <div className="pt-3.5 border-t border-black/10 dark:border-white/10 flex items-center justify-between text-xs font-mono">
              <div className="flex items-center gap-2 text-zinc-700 dark:text-zinc-300 font-medium">
                <span className="h-2 w-2 rounded-full bg-[#E1602A] animate-ping" />
                <span>status: active_scroll_lock</span>
              </div>
              <span className="text-zinc-500 dark:text-zinc-400 font-semibold">Sequence {activeChapter} of 3</span>
            </div>

          </div>
        </div>

        {/* 4. SIDE CONTENT PANELS (Desktop absolute offsets / Mobile stacked triggers) */}
        <div className="relative md:absolute inset-0 z-20 pointer-events-none flex flex-col md:flex-row items-center justify-between w-full max-w-7xl mx-auto px-2 sm:px-6 lg:px-8 gap-5 md:gap-0">
          
          {/* Panel 1 (Sequence 01) */}
          <div
            ref={panel1Ref}
            className="w-full sm:w-[290px] lg:w-[320px] xl:w-[340px] pointer-events-auto md:absolute md:left-4 lg:md:left-8 xl:md:left-12 will-change-[transform,opacity]"
          >
            <div className={`p-5 sm:p-6 rounded-2xl bg-white/95 dark:bg-zinc-900/95 border backdrop-blur-xl shadow-card space-y-3 text-left transition-all duration-300 ${
              activeChapter === 1 ? "border-[#E1602A]/50 ring-1 ring-[#E1602A]/30" : "border-black/10 dark:border-white/10"
            }`}>
              <Badge variant="orange" className="text-[10px] uppercase font-bold">
                01 // MERN Foundations
              </Badge>
              <h3 className="font-display text-lg sm:text-xl font-bold text-black dark:text-white leading-tight">
                Full-Stack Precision & High-Speed Logic
              </h3>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 font-sans leading-relaxed">
                Specialized in building end-to-end full-stack architectures with React, Node.js, Express, and MongoDB with scalable REST APIs.
              </p>
              <div className="pt-2 flex items-center gap-3 text-xs font-mono text-zinc-600 dark:text-zinc-400">
                <span className="font-bold text-black dark:text-white">5+ Full-Stack Apps</span>
                <span>•</span>
                <span className="text-[#E1602A] font-semibold">98%+ Responsive</span>
              </div>
            </div>
          </div>

          {/* Panel 2 (Sequence 02) */}
          <div
            ref={panel2Ref}
            className="w-full sm:w-[290px] lg:w-[320px] xl:w-[340px] pointer-events-auto md:opacity-0 md:absolute md:right-4 lg:md:right-8 xl:md:right-12 will-change-[transform,opacity]"
          >
            <div className={`p-5 sm:p-6 rounded-2xl bg-white/95 dark:bg-zinc-900/95 border backdrop-blur-xl shadow-card space-y-3 text-left transition-all duration-300 ${
              activeChapter === 2 ? "border-[#E1602A]/50 ring-1 ring-[#E1602A]/30" : "border-black/10 dark:border-white/10"
            }`}>
              <Badge variant="orange" className="text-[10px] uppercase font-bold">
                02 // Production Intern
              </Badge>
              <h3 className="font-display text-lg sm:text-xl font-bold text-black dark:text-white leading-tight">
                Torq Designs Interface Engineering
              </h3>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 font-sans leading-relaxed">
                Converting complex Figma design systems into pixel-perfect React code with 100% accuracy and 95+ PageSpeed optimizations.
              </p>
              <div className="pt-2 grid grid-cols-2 gap-2 text-xs font-mono">
                <div className="p-2 rounded-lg bg-black/[0.03] dark:bg-white/[0.04] border border-black/[0.06] dark:border-white/[0.08]">
                  <span className="text-[10px] text-zinc-400 dark:text-zinc-500 block">ENGAGEMENT</span>
                  <span className="font-bold text-[#E1602A]">+30% Boost</span>
                </div>
                <div className="p-2 rounded-lg bg-black/[0.03] dark:bg-white/[0.04] border border-black/[0.06] dark:border-white/[0.08]">
                  <span className="text-[10px] text-zinc-400 dark:text-zinc-500 block">PERFORMANCE</span>
                  <span className="font-bold text-black dark:text-white">95+ PageSpeed</span>
                </div>
              </div>
            </div>
          </div>

          {/* Panel 3 (Sequence 03) */}
          <div
            ref={panel3Ref}
            className="w-full sm:w-[290px] lg:w-[320px] xl:w-[340px] pointer-events-auto md:opacity-0 md:absolute md:left-4 lg:md:left-8 xl:md:left-12 will-change-[transform,opacity]"
          >
            <div className={`p-5 sm:p-6 rounded-2xl bg-white/95 dark:bg-zinc-900/95 border backdrop-blur-xl shadow-card space-y-3 text-left transition-all duration-300 ${
              activeChapter === 3 ? "border-[#E1602A]/50 ring-1 ring-[#E1602A]/30" : "border-black/10 dark:border-white/10"
            }`}>
              <Badge variant="orange" className="text-[10px] uppercase font-bold">
                03 // Velocity & Scale
              </Badge>
              <h3 className="font-display text-lg sm:text-xl font-bold text-black dark:text-white leading-tight">
                Reusable Systems & Rapid Delivery
              </h3>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 font-sans leading-relaxed">
                Modular component architectures cutting frontend turnaround by 35% while eliminating 55% of code duplication.
              </p>
              <div className="pt-2 flex items-center gap-3 text-xs font-mono text-zinc-600 dark:text-zinc-400">
                <span className="font-bold text-black dark:text-white">4 IBM Certifications</span>
                <span>•</span>
                <span className="text-[#E1602A] font-semibold">20+ Repositories</span>
              </div>
            </div>
          </div>

        </div>

        {/* 5. FLOATING PARALLAX ACCENT BADGES (Desktop only) */}
        <div
          ref={badge1Ref}
          className="pointer-events-none absolute top-[16%] left-[6%] z-20 hidden md:flex items-center gap-2 p-2.5 rounded-xl bg-white/90 dark:bg-zinc-900/90 border border-black/10 dark:border-white/15 shadow-sm backdrop-blur-md text-xs font-mono text-zinc-700 dark:text-zinc-300"
        >
          <Cpu className="h-4 w-4 text-[#E1602A]" />
          <span>React 18 & Node.js</span>
        </div>

        <div
          ref={badge2Ref}
          className="pointer-events-none absolute top-[20%] right-[6%] z-20 hidden md:flex items-center gap-2 p-2.5 rounded-xl bg-white/90 dark:bg-zinc-900/90 border border-black/10 dark:border-white/15 shadow-sm backdrop-blur-md text-xs font-mono text-zinc-700 dark:text-zinc-300 opacity-0"
        >
          <Briefcase className="h-4 w-4 text-[#E1602A]" />
          <span>Torq Designs Verified</span>
        </div>

        <div
          ref={badge3Ref}
          className="pointer-events-none absolute bottom-[16%] left-[6%] z-20 hidden md:flex items-center gap-2 p-2.5 rounded-xl bg-white/90 dark:bg-zinc-900/90 border border-black/10 dark:border-white/15 shadow-sm backdrop-blur-md text-xs font-mono text-zinc-700 dark:text-zinc-300 opacity-0"
        >
          <Sparkles className="h-4 w-4 text-[#E1602A]" />
          <span>95+ PageSpeed Index</span>
        </div>

      </div>
    </section>
  );
}

export default PinnedShowcase;
