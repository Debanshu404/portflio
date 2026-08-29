import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ExternalLink, Github, ArrowRight, Sparkles, Layers, ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { DeviceFrame } from "@/components/shared/DeviceFrame";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { projects } from "@/data/projects";

gsap.registerPlugin(ScrollTrigger);

export function FeaturedWork() {
  const sectionRef = useRef(null);
  const triggerRef = useRef(null);
  const headerRef = useRef(null);
  const stageRef = useRef(null);
  const trackRef = useRef(null);
  const mobileTrackRef = useRef(null);
  const progressBarRef = useRef(null);
  const progressTextRef = useRef(null);
  
  const [mobileSlide, setMobileSlide] = useState(1);

  const showcaseProjects = projects.filter((p) => p.featured || p.category === "mern").slice(0, 5);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!triggerRef.current) return;

    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 100);

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      // DESKTOP: Master Pinned Horizontal Scrub
      mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
        if (!trackRef.current) return;
        const track = trackRef.current;
        const getScrollAmount = () => track.scrollWidth - window.innerWidth + 120;

        const pinTimeline = gsap.timeline({
          scrollTrigger: {
            trigger: triggerRef.current,
            pin: true,
            pinSpacing: true,
            scrub: 1,
            start: "top top",
            end: () => `+=${getScrollAmount() * 1.4}`,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              if (progressBarRef.current) {
                progressBarRef.current.style.width = `${Math.round(self.progress * 100)}%`;
              }
              if (progressTextRef.current) {
                const currentSlide = Math.min(
                  showcaseProjects.length,
                  Math.floor(self.progress * showcaseProjects.length) + 1
                );
                progressTextRef.current.innerText = `0${currentSlide} / 0${showcaseProjects.length}`;
              }
            },
          },
        });

        pinTimeline
          .fromTo(
            headerRef.current,
            { opacity: 0, y: -20 },
            { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" }
          )
          .fromTo(
            stageRef.current,
            { scale: 0.92, opacity: 0.7 },
            { scale: 1, opacity: 1, duration: 1.1, ease: "power3.out" },
            0
          )
          .to({}, { duration: 0.3 })
          .to(track, {
            x: () => -getScrollAmount(),
            duration: 6,
            ease: "none",
          })
          .to(stageRef.current, {
            scale: 0.95,
            opacity: 0.85,
            duration: 0.8,
            ease: "power2.in",
          });
      });

      // MOBILE: Smooth Entrance Reveal
      mm.add("(max-width: 767px)", () => {
        gsap.fromTo(
          headerRef.current,
          { opacity: 0, y: -20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: "power2.out",
            scrollTrigger: {
              trigger: headerRef.current,
              start: "top 85%",
            },
          }
        );

        if (mobileTrackRef.current) {
          gsap.fromTo(
            mobileTrackRef.current,
            { opacity: 0, y: 30 },
            {
              opacity: 1,
              y: 0,
              duration: 0.8,
              ease: "power3.out",
              scrollTrigger: {
                trigger: mobileTrackRef.current,
                start: "top 85%",
              },
            }
          );
        }
      });

      return () => mm.revert();
    }, triggerRef);

    return () => {
      clearTimeout(timer);
      ctx.revert();
    };
  }, [showcaseProjects.length]);

  const handleMobileScroll = (e) => {
    const el = e.currentTarget;
    const scrollLeft = el.scrollLeft;
    const itemWidth = el.offsetWidth * 0.88;
    const index = Math.min(showcaseProjects.length, Math.max(1, Math.round(scrollLeft / itemWidth) + 1));
    setMobileSlide(index);
  };

  return (
    <section id="featured-work" ref={sectionRef} className="relative bg-transparent border-t border-black/[0.06] dark:border-white/[0.06] overflow-visible">
      {/* Viewport Container */}
      <div ref={triggerRef} className="relative md:h-screen w-full overflow-hidden flex flex-col justify-between py-8 md:py-8">
        
        {/* Top Header & Horizontal Tracker Bar */}
        <div
          ref={headerRef}
          className="max-w-6xl mx-auto px-4 sm:px-6 w-full flex items-center justify-between z-10 flex-shrink-0 mb-6 md:mb-0"
        >
          <div>
            <div className="flex items-center gap-2 font-mono text-xs text-[#E1602A] mb-1 font-medium">
              <span>04 // FEATURED_SHOWCASE</span>
              <span className="h-px w-10 bg-[#E1602A]/30" />
            </div>
            <h2 className="editorial-headline text-2xl sm:text-3xl font-bold tracking-tight text-[#111111] dark:text-[#F4F4F5]">
              Selected Works <span className="text-zinc-400 dark:text-zinc-500 font-normal text-lg sm:text-2xl ml-2 hidden sm:inline">— Production Builds</span>
            </h2>
          </div>

          <div className="flex items-center gap-3">
            {/* Desktop live slide index */}
            <span ref={progressTextRef} className="font-mono text-xs text-zinc-500 dark:text-zinc-400 bg-white/90 dark:bg-zinc-900/90 backdrop-blur-md border border-black/[0.08] dark:border-white/10 px-3 py-1.5 rounded-full shadow-sm hidden md:inline-block">
              01 / 0{showcaseProjects.length}
            </span>

            {/* Mobile swipe counter */}
            <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400 bg-white/90 dark:bg-zinc-900/90 border border-black/[0.08] dark:border-white/10 px-3 py-1.5 rounded-full shadow-sm md:hidden font-semibold text-[#E1602A]">
              0{mobileSlide} / 0{showcaseProjects.length}
            </span>

            <Link to="/work">
              <Button variant="outline" size="sm" className="gap-1.5 font-sans text-xs rounded-full px-3.5 bg-white/90 dark:bg-zinc-900/90 dark:border-white/15 dark:text-zinc-200 shadow-sm">
                <span>All (11)</span>
                <ArrowRight className="h-3 w-3 text-[#E1602A]" />
              </Button>
            </Link>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* DESKTOP: GSAP PINNED HORIZONTAL STAGE                                     */}
        {/* ========================================================================= */}
        <div
          ref={stageRef}
          className="hidden md:flex relative w-full flex-1 items-center overflow-visible md:my-auto will-change-transform transform-gpu origin-center"
        >
          <div
            ref={trackRef}
            className="flex items-center gap-8 sm:gap-12 px-6 sm:px-16 w-max will-change-transform"
          >
            {showcaseProjects.map((project, idx) => (
              <div
                key={project.id}
                className="w-[680px] lg:w-[840px] flex-shrink-0"
              >
                <div className="editorial-card p-6 sm:p-8 bg-white/95 dark:bg-zinc-900/95 backdrop-blur-lg border border-black/[0.08] dark:border-white/10 shadow-card hover:shadow-card-hover transition-all duration-300">
                  <div className="grid grid-cols-12 gap-8 items-center">
                    
                    {/* Visual Screenshot Frame (7 cols) */}
                    <div className="col-span-7">
                      <DeviceFrame
                        url={project.previewUrl}
                        title={project.title}
                        aspectRatio="aspect-[16/10]"
                        onClickUrl={project.liveUrl}
                        theme="light"
                      >
                        <div className="relative h-full w-full overflow-hidden bg-white dark:bg-zinc-950 group">
                          <img
                            src={project.image}
                            alt={project.title}
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                            <span className="font-mono text-xs text-white bg-black/80 px-3 py-1 rounded-full border border-white/20 backdrop-blur-sm">
                              Live Production Build
                            </span>
                          </div>
                        </div>
                      </DeviceFrame>
                    </div>

                    {/* Details & Specs (5 cols) */}
                    <div className="col-span-5 space-y-4 text-left">
                      <div className="flex items-center gap-2">
                        <Badge variant="orange" className="uppercase text-[10px]">
                          {project.categoryLabel}
                        </Badge>
                        <span className="font-mono text-xs text-zinc-400 dark:text-zinc-500">
                          // 0{idx + 1}
                        </span>
                      </div>

                      <h3 className="font-display text-2xl lg:text-3xl font-bold text-black dark:text-white tracking-tight">
                        {project.title}
                      </h3>

                      <p className="font-sans text-xs sm:text-sm text-[#E1602A] font-medium">
                        {project.tagline}
                      </p>

                      <p className="text-xs text-zinc-600 dark:text-zinc-400 font-sans line-clamp-3 leading-relaxed">
                        {project.description}
                      </p>

                      {/* Metrics */}
                      <div className="grid grid-cols-3 gap-2 py-2.5 border-y border-black/[0.06] dark:border-white/[0.08]">
                        {project.metrics.map((m, mIdx) => (
                          <div key={mIdx}>
                            <span className="font-mono text-[9px] text-zinc-400 dark:text-zinc-500 uppercase block truncate">
                              {m.label}
                            </span>
                            <span className="font-display text-xs font-bold text-black dark:text-white truncate block mt-0.5">
                              {m.value}
                            </span>
                          </div>
                        ))}
                      </div>

                      {/* Tags */}
                      <div className="flex flex-wrap gap-1">
                        {project.tags.slice(0, 3).map((tag) => (
                          <span
                            key={tag}
                            className="rounded px-2 py-0.5 font-sans text-[10px] bg-black/[0.03] dark:bg-white/[0.05] border border-black/[0.06] dark:border-white/10 text-zinc-700 dark:text-zinc-300 font-medium"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      {/* Action Links */}
                      <div className="flex items-center gap-3 pt-1">
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full bg-[#E1602A] px-4 py-2 text-xs font-medium text-white shadow-md shadow-[#E1602A]/20 hover:bg-[#D0521D] transition-all font-sans"
                        >
                          <span>Live Site</span>
                          <ExternalLink className="h-3 w-3" />
                        </a>

                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full border border-black/10 dark:border-white/15 bg-white/90 dark:bg-zinc-900/90 backdrop-blur-md px-3.5 py-2 text-xs font-sans text-zinc-700 dark:text-zinc-300 hover:border-black/20 dark:hover:border-white/30 hover:text-black dark:hover:text-white transition-all"
                        >
                          <Github className="h-3 w-3" />
                          <span>Repo</span>
                        </a>
                      </div>

                    </div>

                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ========================================================================= */}
        {/* MOBILE: SWIPEABLE HORIZONTAL TOUCH CAROUSEL WITH SNAP                     */}
        {/* ========================================================================= */}
        <div
          ref={mobileTrackRef}
          onScroll={handleMobileScroll}
          className="md:hidden flex overflow-x-auto snap-x snap-mandatory gap-4 px-4 pb-4 no-scrollbar -mx-4"
          style={{ scrollSnapType: "x mandatory", WebkitOverflowScrolling: "touch" }}
        >
          {showcaseProjects.map((project, idx) => (
            <div
              key={project.id}
              className="w-[86vw] flex-shrink-0 snap-center first:pl-4 last:pr-4"
            >
              <div className="rounded-3xl p-5 bg-white/95 dark:bg-zinc-900/95 border border-black/[0.08] dark:border-white/10 shadow-lg space-y-4 text-left">
                
                {/* Screenshot Frame */}
                <DeviceFrame
                  url={project.previewUrl}
                  title={project.title}
                  aspectRatio="aspect-[16/10]"
                  onClickUrl={project.liveUrl}
                  theme="light"
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-full w-full object-cover"
                  />
                </DeviceFrame>

                {/* Details */}
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <Badge variant="orange" className="uppercase text-[9px]">
                      {project.categoryLabel}
                    </Badge>
                    <span className="font-mono text-[10px] text-zinc-400 dark:text-zinc-500">
                      // 0{idx + 1}
                    </span>
                  </div>

                  <h3 className="font-display text-xl font-bold text-black dark:text-white">
                    {project.title}
                  </h3>

                  <p className="text-xs text-zinc-600 dark:text-zinc-400 font-sans line-clamp-2 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Quick stats */}
                  <div className="flex items-center justify-between py-2 border-y border-black/[0.06] dark:border-white/[0.08] text-xs font-mono">
                    <span className="text-zinc-500">{project.metrics[0]?.label}:</span>
                    <span className="font-bold text-[#E1602A]">{project.metrics[0]?.value}</span>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2.5 pt-1">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 text-center py-2 rounded-full bg-[#E1602A] text-white text-xs font-medium font-sans shadow-sm"
                    >
                      Live Site
                    </a>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 text-center py-2 rounded-full border border-black/10 dark:border-white/15 bg-black/[0.02] dark:bg-white/[0.05] text-zinc-800 dark:text-zinc-200 text-xs font-sans font-medium"
                    >
                      Repo
                    </a>
                  </div>

                </div>

              </div>
            </div>
          ))}
        </div>

        {/* Mobile Swipe Hint */}
        <div className="md:hidden flex items-center justify-between px-4 pt-2 text-xs font-mono text-zinc-400 dark:text-zinc-500">
          <span>Swipe horizontally →</span>
          <span className="text-[#E1602A] font-semibold">{mobileSlide} of {showcaseProjects.length}</span>
        </div>

        {/* Bottom Pinned Progress Bar (Desktop only) */}
        <div className="hidden md:flex max-w-6xl mx-auto px-4 sm:px-6 w-full items-center justify-between gap-6 z-10 flex-shrink-0">
          <div className="flex-1 h-1 bg-black/[0.08] dark:bg-white/[0.1] rounded-full overflow-hidden">
            <div
              ref={progressBarRef}
              className="h-full bg-[#E1602A] rounded-full transition-all duration-75"
              style={{ width: "20%" }}
            />
          </div>

          <div className="flex items-center gap-3 text-xs font-sans text-zinc-500 dark:text-zinc-400 whitespace-nowrap">
            <span className="font-mono text-zinc-400 dark:text-zinc-500">Scroll to advance →</span>
            <Link to="/work" className="text-[#E1602A] font-semibold hover:underline">
              View All 11 Builds
            </Link>
          </div>
        </div>

      </div>
    </section>
  );
}

export default FeaturedWork;
