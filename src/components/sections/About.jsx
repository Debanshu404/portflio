import React, { useEffect, useRef } from "react";
import { Briefcase, GraduationCap, ArrowUpRight, CheckCircle2, Award, Zap, Code, ShieldCheck, Sparkles, User, Terminal } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Badge } from "@/components/ui/badge";

gsap.registerPlugin(ScrollTrigger);

export function About() {
  const sectionRef = useRef(null);
  const containerRef = useRef(null);
  const tagRef = useRef(null);
  const headlineRef = useRef(null);
  const sublineRef = useRef(null);
  const storyRef = useRef(null);
  const card1Ref = useRef(null);
  const card2Ref = useRef(null);
  const statusPanelRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          toggleActions: "play none none none",
          once: true,
        },
      });

      // Status Tag & Title Masked Split Reveal
      tl.fromTo(
        tagRef.current,
        { opacity: 0, x: -20, filter: "blur(4px)" },
        { opacity: 1, x: 0, filter: "blur(0px)", duration: 0.6, ease: "power3.out" }
      )
        .fromTo(
          headlineRef.current,
          { yPercent: 100, rotateZ: 1.5, opacity: 0 },
          { yPercent: 0, rotateZ: 0, opacity: 1, duration: 0.85, ease: "power4.out" },
          "-=0.4"
        )
        .fromTo(
          sublineRef.current,
          { opacity: 0, y: 20, filter: "blur(6px)" },
          { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.75, ease: "power3.out" },
          "-=0.5"
        )
        // Staggered Paragraph Blur-to-Focus Dissolve
        .fromTo(
          storyRef.current?.children || [],
          { opacity: 0, y: 25, filter: "blur(8px)" },
          {
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
            duration: 0.8,
            stagger: 0.16,
            ease: "power3.out",
          },
          "-=0.4"
        )
        // Left Highlights 3D Spring Lift
        .fromTo(
          [card1Ref.current, card2Ref.current],
          {
            opacity: 0,
            y: 40,
            scale: 0.92,
            rotateX: 12,
            transformPerspective: 1000,
          },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            rotateX: 0,
            duration: 0.9,
            stagger: 0.12,
            ease: "back.out(1.5)",
          },
          "-=0.5"
        )
        // Right Console Slide-In
        .fromTo(
          statusPanelRef.current,
          {
            opacity: 0,
            x: 50,
            scale: 0.95,
          },
          {
            opacity: 1,
            x: 0,
            scale: 1,
            duration: 1,
            ease: "power4.out",
          },
          "-=0.8"
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={sectionRef}
      id="about"
      className="relative pt-20 pb-24 px-4 sm:px-8 lg:px-12 bg-transparent text-[#111111] dark:text-[#F4F4F5] overflow-hidden"
    >
      <div
        ref={containerRef}
        className="max-w-6xl mx-auto relative z-10 will-change-transform"
      >
        
        {/* Section Header */}
        <div className="mb-14">
          <div
            ref={tagRef}
            className="flex items-center gap-2 font-mono text-xs text-[#E1602A] mb-3 font-medium will-change-[transform,opacity]"
          >
            <span>01 // BACKGROUND & PURPOSE</span>
            <span className="h-px w-12 bg-[#E1602A]/30" />
          </div>

          <div className="space-y-1">
            <div className="overflow-hidden py-1">
              <h2
                ref={headlineRef}
                className="editorial-headline text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#111111] dark:text-[#F4F4F5] will-change-transform inline-block"
              >
                About Me
              </h2>
            </div>
            <p
              ref={sublineRef}
              className="text-zinc-400 dark:text-zinc-500 font-normal text-2xl sm:text-3xl lg:text-4xl font-display will-change-transform"
            >
              High-speed web systems with zero friction
            </p>
          </div>
        </div>

        {/* 2-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Verbatim Story & Highlight Bullets (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <div
              ref={storyRef}
              className="space-y-4 text-zinc-600 dark:text-zinc-400 text-base leading-relaxed font-sans font-light"
            >
              <p className="will-change-[transform,opacity]">
                I'm a passionate <strong className="text-black dark:text-white font-semibold">Full Stack Developer</strong> currently in my 3rd year of B.Tech CSE, building responsive and scalable web applications with the <strong className="text-[#E1602A] font-semibold">MERN stack</strong> (MongoDB, Express.js, React, Node.js).
              </p>
              <p className="will-change-[transform,opacity]">
                At <strong className="text-black dark:text-white font-semibold">Torq Designs</strong>, I convert UI/UX designs into production-ready interfaces with <strong className="text-black dark:text-white font-semibold">100% accuracy</strong>, create interactive components that boost engagement by <strong className="text-[#E1602A] font-semibold">30%</strong>, and optimize websites to achieve <strong className="text-[#E1602A] font-semibold">95+ PageSpeed scores</strong>.
              </p>
              <p className="will-change-[transform,opacity]">
                I specialize in building full-stack MERN applications (<span className="text-zinc-800 dark:text-zinc-200 font-medium">98%+ responsive</span>), scalable APIs with MongoDB/Express, reusable React components that cut development time by <strong className="text-black dark:text-white font-semibold">35%</strong>, and secure authentication flows. From an IMDb clone with 10K+ movies and Firebase auth to a fitness platform with a Node.js backend and GSAP animations, I deliver end-to-end, high-performance products users love.
              </p>
            </div>

            {/* Core Impact Highlight Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div
                ref={card1Ref}
                className="editorial-card p-5 bg-black/[0.02] dark:bg-white/[0.04] border border-black/[0.08] dark:border-white/10 shadow-sm hover:shadow-card-hover transition-all duration-300 will-change-transform"
              >
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-50 dark:bg-[#E1602A]/10 text-[#E1602A] border border-[#E1602A]/20 flex-shrink-0">
                    <Briefcase className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-sm font-bold text-black dark:text-white">Torq Designs</h3>
                    <p className="font-sans text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">Frontend Intern · UI/UX to Code</p>
                  </div>
                </div>
              </div>

              <div
                ref={card2Ref}
                className="editorial-card p-5 bg-black/[0.02] dark:bg-white/[0.04] border border-black/[0.08] dark:border-white/10 shadow-sm hover:shadow-card-hover transition-all duration-300 will-change-transform"
              >
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-black/[0.04] dark:bg-white/[0.06] text-black dark:text-white border border-black/10 dark:border-white/10 flex-shrink-0">
                    <GraduationCap className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-sm font-bold text-black dark:text-white">B.Tech CSE (3rd Year)</h3>
                    <p className="font-sans text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">ABIT · Core CS & Software Engg</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Clean Interactive Status Panel (5 cols) */}
          <div
            ref={statusPanelRef}
            className="lg:col-span-5 space-y-4 will-change-transform"
          >
            <div className="editorial-card p-6 bg-black/[0.02] dark:bg-white/[0.04] border border-black/[0.08] dark:border-white/10 space-y-6 shadow-sm hover:shadow-card-hover transition-all duration-300">
              
              {/* Profile Card Header */}
              <div className="flex items-center justify-between pb-4 border-b border-black/[0.06] dark:border-white/[0.08]">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#141416] dark:bg-white text-white dark:text-black font-mono font-bold text-xs">
                    DP
                  </div>
                  <div>
                    <h4 className="font-display text-sm font-bold text-black dark:text-white">Debanshu Pati</h4>
                    <p className="font-mono text-xs text-zinc-400 dark:text-zinc-500">debanshupati12345@gmail.com</p>
                  </div>
                </div>
                <Badge variant="orange" className="text-xs">
                  Active
                </Badge>
              </div>

              {/* Current Focus List */}
              <div className="space-y-3">
                <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-400 dark:text-zinc-500 font-semibold block">
                  ACTIVE ENGAGEMENTS:
                </span>
                <div className="space-y-2.5 text-xs font-sans text-zinc-600 dark:text-zinc-400">
                  <div className="flex items-start gap-2.5 p-3 rounded-xl bg-black/[0.02] dark:bg-white/[0.03] border border-black/[0.04] dark:border-white/[0.06] hover:bg-black/[0.04] dark:hover:bg-white/[0.06] transition-colors">
                    <span className="text-[#E1602A] font-bold">01</span>
                    <span><strong className="text-black dark:text-white">Torq Designs Intern:</strong> Converting Figma design systems into pixel-perfect React components.</span>
                  </div>
                  <div className="flex items-start gap-2.5 p-3 rounded-xl bg-black/[0.02] dark:bg-white/[0.03] border border-black/[0.04] dark:border-white/[0.06] hover:bg-black/[0.04] dark:hover:bg-white/[0.06] transition-colors">
                    <span className="text-[#E1602A] font-bold">02</span>
                    <span><strong className="text-black dark:text-white">Placement Preparation:</strong> DSA problem solving on LeetCode & backend system architectures.</span>
                  </div>
                  <div className="flex items-start gap-2.5 p-3 rounded-xl bg-black/[0.02] dark:bg-white/[0.03] border border-black/[0.04] dark:border-white/[0.06] hover:bg-black/[0.04] dark:hover:bg-white/[0.06] transition-colors">
                    <span className="text-[#E1602A] font-bold">03</span>
                    <span><strong className="text-black dark:text-white">Freelance Delivery:</strong> Full-stack MERN MVP development with fast turnaround.</span>
                  </div>
                </div>
              </div>

              {/* Primary Tech Pills */}
              <div className="pt-2 border-t border-black/[0.06] dark:border-white/[0.08]">
                <div className="flex flex-wrap gap-1.5 font-mono text-xs">
                  <span className="px-2.5 py-1 rounded-md bg-black/[0.04] dark:bg-white/[0.06] text-zinc-800 dark:text-zinc-200 border border-black/[0.06] dark:border-white/10">React.js</span>
                  <span className="px-2.5 py-1 rounded-md bg-black/[0.04] dark:bg-white/[0.06] text-zinc-800 dark:text-zinc-200 border border-black/[0.06] dark:border-white/10">Node.js</span>
                  <span className="px-2.5 py-1 rounded-md bg-black/[0.04] dark:bg-white/[0.06] text-zinc-800 dark:text-zinc-200 border border-black/[0.06] dark:border-white/10">Express</span>
                  <span className="px-2.5 py-1 rounded-md bg-black/[0.04] dark:bg-white/[0.06] text-zinc-800 dark:text-zinc-200 border border-black/[0.06] dark:border-white/10">MongoDB</span>
                  <span className="px-2.5 py-1 rounded-md bg-black/[0.04] dark:bg-white/[0.06] text-zinc-800 dark:text-zinc-200 border border-black/[0.06] dark:border-white/10">Tailwind</span>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default About;
