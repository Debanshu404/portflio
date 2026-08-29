import React, { useState, useEffect, useRef } from "react";
import { Layers, Sparkles, Check, Compass, Cpu, Server, Database, Terminal, Code2, ShieldCheck, ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Badge } from "@/components/ui/badge";
import { techStackCategories } from "@/data/techStack";

gsap.registerPlugin(ScrollTrigger);

export function TechStackBento() {
  const [selectedFilter, setSelectedFilter] = useState("all");
  const sectionRef = useRef(null);
  const gridRef = useRef(null);
  const tagRef = useRef(null);
  const headlineRef = useRef(null);
  const tabsRef = useRef(null);

  const domainTabs = [
    { id: "all", label: "All Toolchains (7)" },
    { id: "frontend", label: "Frontend & UI" },
    { id: "backend", label: "Backend & APIs" },
    { id: "databases", label: "Databases" },
    { id: "core-cs", label: "Foundational CS" },
    { id: "devops", label: "DevOps & Tools" },
  ];

  const filteredCategories =
    selectedFilter === "all"
      ? techStackCategories
      : techStackCategories.filter((cat) => cat.id === selectedFilter);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      // 1. Header GSAP Entrance
      const headerTl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          toggleActions: "play none none none",
          once: true,
        },
      });

      headerTl
        .fromTo(
          tagRef.current,
          { opacity: 0, y: -15 },
          { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }
        )
        .fromTo(
          headlineRef.current?.children || [],
          { opacity: 0, y: 25 },
          { opacity: 1, y: 0, duration: 0.7, stagger: 0.1, ease: "power3.out" },
          "-=0.3"
        )
        .fromTo(
          tabsRef.current?.children || [],
          { opacity: 0, y: 15, scale: 0.95 },
          { opacity: 1, y: 0, scale: 1, duration: 0.5, stagger: 0.04, ease: "back.out(1.4)" },
          "-=0.4"
        );

      // 2. Staggered Card Entrance
      if (gridRef.current && !prefersReducedMotion) {
        const cards = gridRef.current.querySelectorAll(".matrix-card");
        gsap.fromTo(
          cards,
          { opacity: 0, y: 25, scale: 0.97 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.6,
            stagger: 0.06,
            ease: "power3.out",
            scrollTrigger: {
              trigger: gridRef.current,
              start: "top 80%",
              toggleActions: "play none none none",
              once: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!gridRef.current) return;
    const cards = gridRef.current.querySelectorAll(".matrix-card");
    gsap.fromTo(
      cards,
      { opacity: 0, y: 15, scale: 0.97 },
      { opacity: 1, y: 0, scale: 1, duration: 0.4, stagger: 0.04, ease: "power3.out" }
    );
  }, [selectedFilter]);

  return (
    <div
      ref={sectionRef}
      id="stack"
      className="relative pt-20 pb-24 px-4 sm:px-8 lg:px-12 bg-transparent text-[#111111] dark:text-[#F4F4F5] overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">

        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
          <div>
            <div ref={tagRef} className="flex items-center gap-2 font-mono text-xs text-[#E1602A] mb-3 font-medium">
              <span>02 // ARCHITECTURAL_MATRIX</span>
              <span className="h-px w-12 bg-[#E1602A]/30" />
            </div>
            <div ref={headlineRef} className="space-y-1">
              <h2 className="editorial-headline text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#111111] dark:text-[#F4F4F5]">
                Engineering Matrix
              </h2>
              <p className="text-zinc-400 dark:text-zinc-500 font-normal text-2xl sm:text-3xl lg:text-4xl font-display">
                Full stack technologies & computational foundations
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 font-mono text-xs text-zinc-500 dark:text-zinc-400 bg-black/[0.03] dark:bg-white/[0.05] border border-black/[0.08] dark:border-white/10 px-3.5 py-1.5 rounded-full shadow-sm">
            <span className="h-2 w-2 rounded-full bg-[#E1602A] animate-pulse" />
            <span>Full-Stack Verified</span>
          </div>
        </div>

        {/* Domain Filter Tabs */}
        <div ref={tabsRef} className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 border-b border-black/[0.06] dark:border-white/[0.08]">
          {domainTabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setSelectedFilter(tab.id)}
              className={`rounded-full px-4 py-1.5 font-sans text-xs font-medium transition-all whitespace-nowrap ${
                selectedFilter === tab.id
                  ? "bg-[#141416] dark:bg-white text-white dark:text-black shadow-sm"
                  : "bg-black/[0.02] dark:bg-white/[0.04] text-zinc-600 dark:text-zinc-400 border border-black/[0.08] dark:border-white/10 hover:border-black/20 dark:hover:border-white/20 hover:text-black dark:hover:text-white"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Compact & Beautiful Classic Bento Grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5"
        >
          {filteredCategories.map((cat) => (
            <div
              key={cat.id}
              className={`matrix-card ${
                selectedFilter === "all" ? cat.span : "col-span-1 md:col-span-1 lg:col-span-1"
              } will-change-transform`}
            >
              <div className="editorial-card h-full p-5 sm:p-6 flex flex-col justify-between bg-black/[0.02] dark:bg-white/[0.04] hover:scale-[1.01] transition-all duration-300 shadow-sm hover:shadow-card-hover border border-black/[0.08] dark:border-white/10">

                {/* Top Category Details */}
                <div>
                  <div className="flex items-center justify-between mb-2.5">
                    <span className="font-mono text-[11px] font-semibold text-zinc-400 dark:text-zinc-500 tracking-wider">
                      {cat.codeLabel}
                    </span>
                    <span className="flex h-2 w-2 rounded-full bg-[#E1602A]" />
                  </div>

                  <h3 className="font-display text-lg sm:text-xl font-bold text-black dark:text-white mb-1.5">
                    {cat.title}
                  </h3>

                  <p className="text-xs text-zinc-500 dark:text-zinc-400 font-sans leading-relaxed mb-4">
                    {cat.description}
                  </p>
                </div>

                {/* Skill Pills Grid */}
                <div className="pt-3.5 border-t border-black/[0.04] dark:border-white/[0.06] space-y-2">
                  <span className="font-mono text-[10px] uppercase text-zinc-400 dark:text-zinc-500 font-semibold tracking-wider block">
                    Core Technologies:
                  </span>

                  <div className="flex flex-wrap gap-1.5">
                    {cat.skills.map((skill) => (
                      <div key={skill.name} className="skill-pill inline-flex items-center">
                        {skill.learning ? (
                          <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#E1602A]/30 bg-[#E1602A]/10 px-2.5 py-1 text-xs font-mono text-[#E1602A] font-semibold">
                            <span className="h-1.5 w-1.5 rounded-full bg-[#E1602A] animate-pulse" />
                            <span>{skill.name}</span>
                            <span className="text-[9px] uppercase tracking-wider opacity-80 pl-0.5">
                              (in progress)
                            </span>
                          </span>
                        ) : (
                          <span className="inline-flex items-center rounded-lg border border-black/[0.08] dark:border-white/10 bg-white/90 dark:bg-black/30 px-2.5 py-1 text-xs font-sans text-zinc-800 dark:text-zinc-200 font-medium hover:border-black/20 dark:hover:border-white/20 transition-all shadow-sm">
                            {skill.name}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            </div>
          ))}
        </div>

        {/* Compact Continuous Evolution Pill */}
        <div className="mt-8 text-center">
          <div className="inline-flex items-center gap-2 p-3 rounded-2xl bg-black/[0.02] dark:bg-white/[0.04] border border-black/[0.08] dark:border-white/10 text-xs font-sans text-zinc-600 dark:text-zinc-400 shadow-sm">
            <Sparkles className="h-3.5 w-3.5 text-[#E1602A]" />
            <span>
              <strong className="text-black dark:text-white font-semibold">Continuous Evolution:</strong>{" "}
              <span className="text-[#E1602A] font-mono font-medium">(in progress)</span> markers reflect active deep-dive topics in scalable distributed systems & deployment automation.
            </span>
          </div>
        </div>

      </div>
    </div>
  );
}

export { TechStackBento as SkillsKinetic };

export default TechStackBento;