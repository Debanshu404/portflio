import React, { useEffect, useRef } from "react";
import { ArrowDown, Copy, Check, ExternalLink, Sparkles, Terminal, Code2, Layers, ArrowUpRight, ShieldCheck, Zap, Laptop, FileText, ChevronRight } from "lucide-react";
import gsap from "gsap";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { TypewriterText } from "@/components/shared/TypewriterText";
import { useClipboard } from "@/hooks/useClipboard";

export function Hero({ introFinished = true }) {
  const { copied, copy } = useClipboard();

  const heroRef = useRef(null);
  const badgeRef = useRef(null);
  const word1Ref = useRef(null);
  const word2Ref = useRef(null);
  const roleRef = useRef(null);
  const descRef = useRef(null);
  const ctaRef = useRef(null);
  const floatingCardRef = useRef(null);
  const glowRef = useRef(null);
  const lightOrbRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion || !heroRef.current) return;

    const ctx = gsap.context(() => {
      // Master Opening Timeline
      const tl = gsap.timeline({
        delay: 0.4,
        defaults: { ease: "power4.out", duration: 1 },
      });

      // 1. Top status capsule
      tl.fromTo(
        badgeRef.current,
        { opacity: 0, y: -20, scale: 0.92 },
        { opacity: 1, y: 0, scale: 1, duration: 0.7 }
      )
        // 2. SplitText Masked Headline Reveal
        .fromTo(
          [word1Ref.current, word2Ref.current],
          { yPercent: 115, rotateZ: 2, skewY: 1.5 },
          { yPercent: 0, rotateZ: 0, skewY: 0, duration: 1.05, stagger: 0.14, ease: "power4.out" },
          "-=0.45"
        )
        // 3. Subtitle Role & Description
        .fromTo(
          roleRef.current,
          { opacity: 0, y: 22 },
          { opacity: 1, y: 0, duration: 0.75 },
          "-=0.6"
        )
        .fromTo(
          descRef.current,
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.7 },
          "-=0.55"
        )
        // 4. Action Buttons
        .fromTo(
          ctaRef.current?.children || [],
          { opacity: 0, y: 20, scale: 0.95 },
          { opacity: 1, y: 0, scale: 1, duration: 0.65, stagger: 0.08, ease: "back.out(1.4)" },
          "-=0.5"
        )
        // 5. Centerpiece Card 3D Entrance
        .fromTo(
          floatingCardRef.current,
          {
            opacity: 0,
            y: 45,
            scale: 0.93,
            rotateX: 8,
            transformPerspective: 1000,
          },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            rotateX: 0,
            duration: 1.1,
            ease: "power4.out",
          },
          "-=0.6"
        );

      // Subtle Ambient Glow Pulsing
      if (glowRef.current) {
        gsap.to(glowRef.current, {
          scale: 1.15,
          opacity: 0.35,
          duration: 4,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      }

      if (lightOrbRef.current) {
        gsap.to(lightOrbRef.current, {
          x: 25,
          y: -20,
          duration: 6,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      }
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const scrollToSection = (id) => {
    const elem = document.getElementById(id);
    if (elem) {
      elem.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative pt-32 sm:pt-40 pb-24 px-4 sm:px-8 bg-transparent overflow-hidden"
    >
      {/* Ambient Lighting Orbs */}
      <div
        ref={glowRef}
        className="pointer-events-none absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[350px] w-[600px] sm:h-[450px] sm:w-[850px] rounded-full bg-gradient-to-r from-[#E1602A]/15 via-orange-500/10 to-transparent blur-[120px] dark:from-[#E1602A]/20 dark:via-orange-600/10 opacity-30 z-0"
        aria-hidden="true"
      />
      <div
        ref={lightOrbRef}
        className="pointer-events-none absolute top-1/3 right-1/4 h-72 w-72 rounded-full bg-orange-400/10 blur-[100px] opacity-25 z-0"
        aria-hidden="true"
      />

      <div className="max-w-4xl mx-auto flex flex-col items-center text-center relative z-10">

        {/* Minimal Status Capsule */}
        <div ref={badgeRef} className="mb-6">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-black/[0.08] dark:border-white/10 bg-white/95 dark:bg-zinc-900/95 backdrop-blur-md px-4 py-1.5 shadow-sm hover:border-[#E1602A]/40 transition-all">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#E1602A] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#E1602A]" />
            </span>
            <span className="font-sans text-xs font-medium text-zinc-800 dark:text-zinc-200">
              Frontend Intern @ <strong className="text-black dark:text-white font-semibold">Torq Designs</strong>
            </span>
            <span className="text-zinc-300 dark:text-zinc-600">•</span>
            <span className="font-mono text-[11px] text-[#E1602A] font-semibold">
              3rd Year B.Tech CSE
            </span>
          </div>
        </div>

        {/* Grand SplitText Headline */}
        <div className="space-y-2 mb-4">
          <h1 className="font-display text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-extrabold tracking-tight text-[#111111] dark:text-[#F4F4F5] leading-[0.98] flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
            <span className="overflow-hidden inline-block py-1">
              <span ref={word1Ref} className="inline-block will-change-transform">
                Debanshu
              </span>
            </span>
            <span className="overflow-hidden inline-block py-1">
              <span ref={word2Ref} className="inline-block will-change-transform text-[#111111] dark:text-[#F4F4F5]">
                Pati
              </span>
            </span>
          </h1>

          {/* Dynamic Role Rotator */}
          <div
            ref={roleRef}
            className="text-xl sm:text-3xl md:text-4xl font-display font-light text-zinc-400 dark:text-zinc-500 min-h-[46px] flex items-center justify-center pt-2"
          >
            <TypewriterText
              words={[
                "Full Stack Developer",
                "MERN Stack Specialist",
                "Frontend Intern @ Torq Designs",
                "B.Tech CSE, 3rd Year @ ABIT",
              ]}
              colorClass="text-[#E1602A]"
            />
          </div>
        </div>

        {/* Editorial Narrative Subtitle */}
        <p
          ref={descRef}
          className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl leading-relaxed font-sans font-light mb-8"
        >
          Building high-performance, scalable web systems with React, Node.js, and MongoDB. Transforming complex Figma design systems into pixel-perfect production code with <strong className="text-black dark:text-white font-medium">100% fidelity</strong>.
        </p>

        {/* Minimal Clean Action Row */}
        <div
          ref={ctaRef}
          className="flex flex-wrap items-center justify-center gap-3.5 mb-14"
        >
          <Button
            size="lg"
            variant="default"
            onClick={() => scrollToSection("featured-work")}
            className="gap-2 font-sans text-sm shadow-lg shadow-[#E1602A]/25 rounded-full px-8 py-3.5 hover:scale-105 transition-all bg-black dark:bg-white text-white dark:text-black hover:bg-[#E1602A] dark:hover:bg-[#E1602A] dark:hover:text-white"
          >
            <span>Explore Selected Work (11)</span>
            <ArrowDown className="h-4 w-4" />
          </Button>

          <button
            onClick={() => copy("debanshupati12345@gmail.com", "Email copied to clipboard!")}
            className="inline-flex items-center gap-2 rounded-full border border-black/[0.08] dark:border-white/15 bg-white/95 dark:bg-zinc-900/95 backdrop-blur-md px-6 py-3.5 text-xs font-mono text-zinc-700 dark:text-zinc-300 hover:border-[#E1602A]/40 hover:text-black dark:hover:text-white transition-all shadow-sm"
            title="Click to copy email address"
          >
            {copied ? (
              <Check className="h-3.5 w-3.5 text-emerald-600" />
            ) : (
              <Copy className="h-3.5 w-3.5 text-zinc-400" />
            )}
            <span>debanshupati12345@gmail.com</span>
          </button>
        </div>

        {/* High-Impact Hero Glassmorphic Telemetry Console */}
        <div
          ref={floatingCardRef}
          className="w-full max-w-2xl rounded-3xl border border-black/[0.08] dark:border-white/10 bg-white/95 dark:bg-[#16161A]/95 backdrop-blur-2xl shadow-card dark:shadow-[0_16px_40px_rgba(0,0,0,0.5)] p-6 sm:p-7 text-left will-change-transform transition-all"
        >
          {/* Card Top Bar */}
          <div className="flex items-center justify-between pb-3.5 border-b border-black/[0.06] dark:border-white/[0.08]">
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
              </div>
              <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400 font-medium pl-1.5">
                debanshu.config.ts
              </span>
            </div>

            <Badge variant="orange" className="text-[10px] uppercase">
              Production Verified
            </Badge>
          </div>

          {/* Clean Key Value Metrics Strip */}
          <div className="grid grid-cols-3 gap-3 py-4 text-center">
            <div className="p-3 rounded-2xl bg-black/[0.02] dark:bg-white/[0.03] border border-black/[0.04] dark:border-white/[0.06]">
              <span className="font-mono text-[10px] text-zinc-400 dark:text-zinc-500 uppercase block">UI Fidelity</span>
              <span className="font-display text-base sm:text-lg font-bold text-black dark:text-white block mt-0.5">100% Accuracy</span>
            </div>
            <div className="p-3 rounded-2xl bg-black/[0.02] dark:bg-white/[0.03] border border-black/[0.04] dark:border-white/[0.06]">
              <span className="font-mono text-[10px] text-zinc-400 dark:text-zinc-500 uppercase block">Performance</span>
              <span className="font-display text-base sm:text-lg font-bold text-[#E1602A] block mt-0.5">95+ PageSpeed</span>
            </div>
            <div className="p-3 rounded-2xl bg-black/[0.02] dark:bg-white/[0.03] border border-black/[0.04] dark:border-white/[0.06]">
              <span className="font-mono text-[10px] text-zinc-400 dark:text-zinc-500 uppercase block">Core Architecture</span>
              <span className="font-display text-base sm:text-lg font-bold text-zinc-900 dark:text-zinc-100 block mt-0.5">MERN Pipeline</span>
            </div>
          </div>

          {/* Card Footer Live Status */}
          <div className="flex items-center justify-between pt-3 border-t border-black/[0.06] dark:border-white/[0.08] text-xs font-mono text-zinc-500 dark:text-zinc-400">
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#E1602A] animate-pulse" />
              <span>status: open_for_roles_and_partnerships</span>
            </div>
            <span className="text-[#E1602A] font-semibold">v2026.1</span>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Hero;
