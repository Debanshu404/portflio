import React, { useEffect, useRef } from "react";
import { ArrowRight, ExternalLink, Sparkles, Briefcase, Code2, Layers, CheckCircle2, ChevronRight, Terminal, Award } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DeviceFrame } from "@/components/shared/DeviceFrame";

gsap.registerPlugin(ScrollTrigger);

export function Experience() {
  const sectionRef = useRef(null);
  const tagRef = useRef(null);
  const headlineRef = useRef(null);
  const row1Ref = useRef(null);
  const row2Ref = useRef(null);
  const nextChapterRef = useRef(null);

  const experiences = [
    {
      id: "torq-designs",
      category: "Frontend & UI/UX Engineering",
      company: "Torq Designs",
      role: "Frontend Development Intern",
      period: "2024 — Present",
      location: "Remote · India",
      description:
        "Converting complex Figma design systems into pixel-perfect, production-grade React interfaces with 100% fidelity. Creating interactive motion components that boosted user engagement by 30%, while optimizing asset pipelines and bundle efficiency to consistently deliver 95+ PageSpeed scores.",
      metrics: [
        { value: "100%", label: "UI / UX FIDELITY", sub: "PIXEL-PERFECT REACT" },
        { value: "+30%", label: "USER ENGAGEMENT", sub: "MOTION & MICRO-INTERACTIONS" },
        { value: "95+", label: "PAGESPEED SCORE", sub: "PERFORMANCE OPTIMIZATION" },
      ],
      tags: ["React.js", "Figma to Code", "Tailwind CSS", "GSAP", "Performance Tuning"],
      image: "/media/imdb-clone-demo.jpg",
      exploreUrl: "#featured-work",
      exploreText: "View Internship Projects →",
    },
    {
      id: "fullstack-eng",
      category: "Full Stack & MERN Architecture",
      company: "Full Stack Engineering & Client Solutions",
      role: "Full-Stack Web Developer & Technical Intern",
      period: "2023 — 2024",
      location: "ABIT · Software Engineering",
      description:
        "Engineered end-to-end full-stack architectures and RESTful microservices with Node.js, Express, MongoDB, and React. Built reusable modular component systems cutting development turnaround by 35% and eliminating 55% of code duplication across responsive production portals.",
      metrics: [
        { value: "35%", label: "FASTER DELIVERY", sub: "REUSABLE ATOMIC SYSTEMS" },
        { value: "55%", label: "DUPLICATION CUT", sub: "MODULAR CODEBASE" },
        { value: "5+", label: "FULL-STACK APPS", sub: "MERN & SECURE AUTH" },
      ],
      tags: ["Node.js", "Express.js", "MongoDB", "REST APIs", "Component Systems"],
      image: "/media/fitzone-demo.jpg",
      exploreUrl: "#featured-work",
      exploreText: "Explore Production Builds →",
    },
  ];

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Header reveal
      gsap.fromTo(
        tagRef.current,
        { opacity: 0, y: -15 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 82%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        headlineRef.current,
        { opacity: 0, y: 25 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            once: true,
          },
        }
      );

      // Staggered Row 1 Entrance
      if (row1Ref.current) {
        gsap.fromTo(
          row1Ref.current.children,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            stagger: 0.15,
            ease: "power3.out",
            scrollTrigger: {
              trigger: row1Ref.current,
              start: "top 78%",
              once: true,
            },
          }
        );
      }

      // Staggered Row 2 Entrance
      if (row2Ref.current) {
        gsap.fromTo(
          row2Ref.current.children,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            stagger: 0.15,
            ease: "power3.out",
            scrollTrigger: {
              trigger: row2Ref.current,
              start: "top 78%",
              once: true,
            },
          }
        );
      }

      // Next Chapter Teaser Entrance
      if (nextChapterRef.current) {
        gsap.fromTo(
          nextChapterRef.current,
          { opacity: 0, y: 35, scale: 0.97 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: nextChapterRef.current,
              start: "top 82%",
              once: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const scrollToSection = (id) => {
    const elem = document.getElementById(id.replace("#", ""));
    if (elem) {
      elem.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div
      ref={sectionRef}
      id="experience"
      className="relative pt-20 pb-24 px-4 sm:px-8 lg:px-12 bg-transparent text-[#111111] dark:text-[#F4F4F5] overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">

        {/* Section Header */}
        <div className="mb-20">
          <div
            ref={tagRef}
            className="flex items-center gap-2 font-mono text-xs text-[#E1602A] mb-3 font-medium"
          >
            <span>03 // PROFESSIONAL_ENGAGEMENTS</span>
            <span className="h-px w-12 bg-[#E1602A]/30" />
          </div>
          <div ref={headlineRef} className="space-y-1">
            <h2 className="editorial-headline text-3xl sm:text-5xl font-bold tracking-tight text-[#111111] dark:text-[#F4F4F5]">
              Experience & Internships
            </h2>
            <p className="text-zinc-400 dark:text-zinc-500 font-normal text-2xl sm:text-3xl font-display">
              Production engineering, interface design fidelity & tangible impact
            </p>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* ROW 1: TORQ DESIGNS (Text Left, Visual Right)                             */}
        {/* ========================================================================= */}
        <div
          ref={row1Ref}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center mb-28"
        >
          {/* Left Column: Details & Metrics (6 cols) */}
          <div className="lg:col-span-6 space-y-6 text-left">
            <div className="flex items-center gap-2 font-mono text-xs text-zinc-500 dark:text-zinc-400">
              <span className="h-1.5 w-1.5 rounded-full bg-[#E1602A]" />
              <span className="font-semibold text-black dark:text-white uppercase tracking-wider">
                {experiences[0].category}
              </span>
              <span className="text-zinc-400 dark:text-zinc-600">•</span>
              <span>{experiences[0].location}</span>
            </div>

            <div>
              <h3 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-black dark:text-white tracking-tight leading-tight">
                {experiences[0].company}
              </h3>
              <p className="font-sans text-sm font-semibold text-[#E1602A] mt-1">
                {experiences[0].role} <span className="text-zinc-400 dark:text-zinc-500 font-normal">({experiences[0].period})</span>
              </p>
            </div>

            <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 font-sans font-light leading-relaxed">
              {experiences[0].description}
            </p>

            <div className="grid grid-cols-3 gap-4 pt-2 pb-2 border-y border-black/[0.06] dark:border-white/[0.08]">
              {experiences[0].metrics.map((m, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="font-display text-2xl sm:text-3xl font-extrabold text-black dark:text-white tracking-tight">
                    {m.value}
                  </div>
                  <div className="font-mono text-[9px] uppercase tracking-wider text-zinc-400 dark:text-zinc-500 font-semibold leading-tight">
                    {m.label}
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <button
                onClick={() => scrollToSection("featured-work")}
                className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-black dark:text-white hover:text-[#E1602A] dark:hover:text-[#E1602A] transition-colors group"
              >
                <span>{experiences[0].exploreText}</span>
                <ChevronRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform text-[#E1602A]" />
              </button>
            </div>
          </div>

          {/* Right Column: Visual Mockup Showcase (6 cols) */}
          <div className="lg:col-span-6">
            <div className="rounded-3xl border border-black/[0.08] dark:border-white/10 bg-black/[0.02] dark:bg-white/[0.04] p-4 sm:p-6 shadow-card hover:shadow-card-hover transition-all duration-300">
              <DeviceFrame
                url="https://torqdesigns.debanshupati.dev"
                title="Torq Designs Production Interface"
                aspectRatio="aspect-[16/10]"
                onClickUrl="https://imdb-clone-debanshu.vercel.app"
              >
                <div className="relative h-full w-full overflow-hidden bg-zinc-950 group">
                  <img
                    src={experiences[0].image}
                    alt={experiences[0].company}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex items-end p-5">
                    <div className="space-y-1">
                      <span className="font-mono text-[10px] uppercase text-[#E1602A] bg-black/80 px-2.5 py-0.5 rounded-full border border-[#E1602A]/30">
                        Live Design System
                      </span>
                      <p className="font-sans text-xs text-white font-medium">
                        100% Pixel-Accurate UI Conversion
                      </p>
                    </div>
                  </div>
                </div>
              </DeviceFrame>
            </div>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* ROW 2: FULL STACK ENGINEERING (Visual Left, Text Right)                  */}
        {/* ========================================================================= */}
        <div
          ref={row2Ref}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center mb-28"
        >
          {/* Left Column: Visual Mockup Showcase (6 cols on lg) */}
          <div className="lg:col-span-6 order-2 lg:order-1">
            <div className="rounded-3xl border border-black/[0.08] dark:border-white/10 bg-black/[0.02] dark:bg-white/[0.04] p-4 sm:p-6 shadow-card hover:shadow-card-hover transition-all duration-300">
              <DeviceFrame
                url="https://fullstack.debanshupati.dev"
                title="Full Stack Architecture & REST APIs"
                aspectRatio="aspect-[16/10]"
                onClickUrl="https://fitzone-gym.vercel.app"
              >
                <div className="relative h-full w-full overflow-hidden bg-zinc-950 group">
                  <img
                    src={experiences[1].image}
                    alt={experiences[1].company}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex items-end p-5">
                    <div className="space-y-1">
                      <span className="font-mono text-[10px] uppercase text-[#E1602A] bg-black/80 px-2.5 py-0.5 rounded-full border border-[#E1602A]/30">
                        Scalable Architecture
                      </span>
                      <p className="font-sans text-xs text-white font-medium">
                        MERN Stack REST APIs & High Performance
                      </p>
                    </div>
                  </div>
                </div>
              </DeviceFrame>
            </div>
          </div>

          {/* Right Column: Details & Metrics (6 cols on lg) */}
          <div className="lg:col-span-6 order-1 lg:order-2 space-y-6 text-left">
            <div className="flex items-center gap-2 font-mono text-xs text-zinc-500 dark:text-zinc-400">
              <span className="h-1.5 w-1.5 rounded-full bg-[#E1602A]" />
              <span className="font-semibold text-black dark:text-white uppercase tracking-wider">
                {experiences[1].category}
              </span>
              <span className="text-zinc-400 dark:text-zinc-600">•</span>
              <span>{experiences[1].location}</span>
            </div>

            <div>
              <h3 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-black dark:text-white tracking-tight leading-tight">
                Full-Stack Systems
              </h3>
              <p className="font-sans text-sm font-semibold text-[#E1602A] mt-1">
                {experiences[1].role} <span className="text-zinc-400 dark:text-zinc-500 font-normal">({experiences[1].period})</span>
              </p>
            </div>

            <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 font-sans font-light leading-relaxed">
              {experiences[1].description}
            </p>

            <div className="grid grid-cols-3 gap-4 pt-2 pb-2 border-y border-black/[0.06] dark:border-white/[0.08]">
              {experiences[1].metrics.map((m, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="font-display text-2xl sm:text-3xl font-extrabold text-black dark:text-white tracking-tight">
                    {m.value}
                  </div>
                  <div className="font-mono text-[9px] uppercase tracking-wider text-zinc-400 dark:text-zinc-500 font-semibold leading-tight">
                    {m.label}
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <button
                onClick={() => scrollToSection("featured-work")}
                className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-black dark:text-white hover:text-[#E1602A] dark:hover:text-[#E1602A] transition-colors group"
              >
                <span>{experiences[1].exploreText}</span>
                <ChevronRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform text-[#E1602A]" />
              </button>
            </div>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* 3. MORE AWAITING // THE NEXT CHAPTER TEASER CARD                         */}
        {/* ========================================================================= */}
        <div
          ref={nextChapterRef}
          className="rounded-3xl border border-black/[0.08] dark:border-white/10 bg-black/[0.02] dark:bg-white/[0.04] backdrop-blur-xl p-8 sm:p-12 shadow-sm text-center space-y-6 max-w-4xl mx-auto"
        >
          <div className="inline-flex items-center gap-2 font-mono text-xs text-[#E1602A] px-3.5 py-1.5 rounded-full bg-[#E1602A]/10 border border-[#E1602A]/20 font-semibold">
            <Sparkles className="h-3.5 w-3.5 animate-pulse" />
            <span>MORE AWAITING // NEXT CHAPTER</span>
          </div>

          <h3 className="font-display text-2xl sm:text-4xl font-extrabold text-black dark:text-white tracking-tight">
            Building the Next Generation of High-Scale Applications
          </h3>

          <p className="font-sans text-sm sm:text-base text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto font-light leading-relaxed">
            Actively expanding into distributed systems, AI-powered developer toolings, and high-concurrency microservices. Open to full-time SWE roles, frontend engineering positions, and ambitious product partnerships.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-xl mx-auto py-3">
            <div className="p-3 rounded-2xl bg-white/80 dark:bg-black/30 border border-black/[0.04] dark:border-white/[0.06]">
              <span className="font-mono text-[10px] text-zinc-400 dark:text-zinc-500 uppercase block">Availability</span>
              <span className="font-display text-sm font-bold text-black dark:text-white block mt-0.5">Immediate / Q3</span>
            </div>
            <div className="p-3 rounded-2xl bg-white/80 dark:bg-black/30 border border-black/[0.04] dark:border-white/[0.06]">
              <span className="font-mono text-[10px] text-zinc-400 dark:text-zinc-500 uppercase block">Target Roles</span>
              <span className="font-display text-sm font-bold text-[#E1602A] block mt-0.5">Frontend / Full-Stack</span>
            </div>
            <div className="p-3 rounded-2xl bg-white/80 dark:bg-black/30 border border-black/[0.04] dark:border-white/[0.06]">
              <span className="font-mono text-[10px] text-zinc-400 dark:text-zinc-500 uppercase block">Location</span>
              <span className="font-display text-sm font-bold text-black dark:text-white block mt-0.5">Remote / On-Site</span>
            </div>
          </div>

          <div className="pt-4">
            <button
              onClick={() => scrollToSection("featured-work")}
              className="inline-flex items-center gap-2.5 rounded-full bg-black dark:bg-white text-white dark:text-black px-8 py-3.5 text-xs font-sans font-bold shadow-lg hover:scale-105 hover:bg-[#E1602A] dark:hover:bg-[#E1602A] dark:hover:text-white transition-all"
            >
              <span>Explore Selected Projects (11)</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Experience;
