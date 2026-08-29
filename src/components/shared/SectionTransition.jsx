import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * SectionTransition Component
 * 
 * Smooth & Obvious Section Upscaling Physics:
 * - Desktop: Scales up from 0.89 to 1.0 (y: 90 -> 0) with a silky power2.out easing curve.
 * - Mobile: Gentle responsive upscaling from 0.96 to 1.0 (y: 35 -> 0) with zero clipping.
 * - Grounded preceding section and scroll-progressed laser horizon line across the bottom.
 */
export function SectionTransition({
  children,
  id,
  sectionIndex = 0,
  glowColor = "rgba(225, 96, 42, 0.08)",
  className = "",
}) {
  const sectionRef = useRef(null);
  const cardStageRef = useRef(null);
  const transitionStrikeRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      // DESKTOP: Prominent 0.89 -> 1.0 Upscaling
      mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
        if (cardStageRef.current && sectionIndex > 0) {
          gsap.fromTo(
            cardStageRef.current,
            {
              scale: 0.89,
              y: 90,
              opacity: 0.65,
            },
            {
              scale: 1,
              y: 0,
              opacity: 1,
              ease: "power2.out",
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top 95%",
                end: "top 25%",
                scrub: 0.7,
              },
            }
          );
        }
      });

      // MOBILE: Gentle 0.96 -> 1.0 Upscaling without clipping
      mm.add("(max-width: 767px) and (prefers-reduced-motion: no-preference)", () => {
        if (cardStageRef.current && sectionIndex > 0) {
          gsap.fromTo(
            cardStageRef.current,
            {
              scale: 0.96,
              y: 35,
              opacity: 0.85,
            },
            {
              scale: 1,
              y: 0,
              opacity: 1,
              ease: "power2.out",
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top 95%",
                end: "top 40%",
                scrub: 0.5,
              },
            }
          );
        }
      });

      // Scroll-Progressed Laser Line on Bottom Edge
      if (transitionStrikeRef.current && !prefersReducedMotion) {
        gsap.fromTo(
          transitionStrikeRef.current,
          {
            scaleX: 0,
            opacity: 0,
          },
          {
            scaleX: 1,
            opacity: 1,
            ease: "power1.inOut",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "center center",
              end: "bottom top",
              scrub: 0.5,
            },
          }
        );
      }

      return () => mm.revert();
    }, sectionRef);

    return () => ctx.revert();
  }, [sectionIndex]);

  return (
    <section
      ref={sectionRef}
      id={id}
      className={`relative w-full py-3 sm:py-6 lg:py-8 px-2 sm:px-6 lg:px-8 overflow-visible ${className}`}
    >
      {/* Prominent Rounded Editorial Stage Card with Responsive Radii */}
      <div
        ref={cardStageRef}
        className="max-w-7xl mx-auto rounded-[1.75rem] sm:rounded-[2.5rem] lg:rounded-[3.2rem] bg-white dark:bg-[#16161A] border border-black/[0.08] dark:border-white/[0.08] shadow-card dark:shadow-[0_16px_48px_rgba(0,0,0,0.55)] overflow-hidden relative z-10 will-change-[transform,opacity] transform-gpu origin-top transition-colors duration-300"
        style={{ transformOrigin: "center top" }}
      >
        {children}

        {/* Bottom Edge Laser Strike Filament */}
        <div
          ref={transitionStrikeRef}
          className="absolute bottom-0 left-0 right-0 h-[2px] origin-center bg-gradient-to-r from-transparent via-[#E1602A] to-transparent shadow-[0_0_12px_#E1602A] opacity-0 will-change-transform hidden dark:block pointer-events-none"
        />
      </div>
    </section>
  );
}

export default SectionTransition;
