import React, { useEffect, useRef } from "react";
import gsap from "gsap";

export function CinematicIntro({ onComplete }) {
  const containerRef = useRef(null);
  const column1Ref = useRef(null);
  const column2Ref = useRef(null);
  const column3Ref = useRef(null);
  const logoRef = useRef(null);
  const accentBarRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      if (onComplete) onComplete();
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          if (containerRef.current) {
            containerRef.current.style.display = "none";
          }
          if (onComplete) onComplete();
        },
      });

      // 1. Initial Monogram Logo Reveal
      tl.fromTo(
        logoRef.current,
        { opacity: 0, y: 20, scale: 0.92 },
        { opacity: 1, y: 0, scale: 1, duration: 0.5, ease: "power3.out" }
      )
        .fromTo(
          accentBarRef.current,
          { scaleX: 0 },
          { scaleX: 1, duration: 0.4, ease: "power2.out" },
          "-=0.2"
        )
        // 2. Logo Fade out & lift
        .to(
          logoRef.current,
          { opacity: 0, y: -25, scale: 1.05, duration: 0.35, ease: "power2.in" },
          "+=0.15"
        )
        // 3. Staggered Column Shutter Wipe
        .to(
          [column1Ref.current, column2Ref.current, column3Ref.current],
          {
            scaleY: 0,
            transformOrigin: "top center",
            duration: 0.75,
            stagger: 0.08,
            ease: "power4.inOut",
          },
          "-=0.1"
        )
        .to(
          containerRef.current,
          { opacity: 0, pointerEvents: "none", duration: 0.1 },
          "-=0.1"
        );
    }, containerRef);

    return () => ctx.revert();
  }, [onComplete]);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-50 pointer-events-auto flex overflow-hidden"
      style={{ willChange: "transform, opacity" }}
    >
      {/* 3 Staggered Columns forming the architectural shutter */}
      <div
        ref={column1Ref}
        className="h-full flex-1 bg-[#141416] border-r border-white/5 relative"
      />
      <div
        ref={column2Ref}
        className="h-full flex-1 bg-[#18181C] border-r border-white/5 relative"
      />
      <div
        ref={column3Ref}
        className="h-full flex-1 bg-[#141416] relative"
      />

      {/* Center Monogram / Brand Emblem in opening transition */}
      <div
        ref={logoRef}
        className="absolute inset-0 flex flex-col items-center justify-center text-white pointer-events-none z-10"
      >
        <div className="flex items-center gap-2.5 font-display text-2xl sm:text-3xl font-extrabold tracking-tight">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#E1602A] text-white shadow-lg shadow-[#E1602A]/30">
            <span className="font-mono text-sm font-bold">DP</span>
          </div>
          <div className="flex items-center">
            <span>Debanshu</span>
            <span className="text-[#E1602A] font-light">.dev</span>
          </div>
        </div>

        <p className="font-mono text-xs text-zinc-400 mt-2 tracking-widest uppercase">
          Full Stack Architecture · MERN Specialist
        </p>

        {/* Accent expanding line */}
        <div
          ref={accentBarRef}
          className="mt-3 h-[2px] w-24 bg-[#E1602A] origin-center"
        />
      </div>
    </div>
  );
}
