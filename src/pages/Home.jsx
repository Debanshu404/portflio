import React from "react";
import { Hero } from "@/components/sections/Hero";
import { PinnedShowcase } from "@/components/sections/PinnedShowcase";
import { About } from "@/components/sections/About";
import { TechStackBento } from "@/components/sections/TechStackBento";
import { Experience } from "@/components/sections/Experience";
import { FeaturedWork } from "@/components/sections/FeaturedWork";
import { Contact } from "@/components/sections/Contact";
import { SectionTransition } from "@/components/shared/SectionTransition";
import { useScrollSpy } from "@/hooks/useScrollReveal";

export function Home({ introFinished = true }) {
  useScrollSpy(["hero", "showcase", "about", "stack", "experience", "featured-work", "contact"]);

  return (
    <main className="relative flex flex-col bg-[#E8E7E2] dark:bg-[#0A0A0C] text-[#111111] dark:text-[#F4F4F5] overflow-x-clip transition-colors duration-300 py-6 sm:py-10">
      {/* 0. Hero Section */}
      <SectionTransition id="hero" sectionIndex={0}>
        <Hero introFinished={introFinished} />
      </SectionTransition>

      {/* 1. Pinned Centerpiece Showcase Sequence */}
      <PinnedShowcase />

      {/* 2. About Me Section with Prominent Rounded Card Stage */}
      <SectionTransition id="about" sectionIndex={1}>
        <About />
      </SectionTransition>

      {/* 3. Engineering Matrix Section with Prominent Rounded Card Stage */}
      <SectionTransition id="stack" sectionIndex={2}>
        <TechStackBento />
      </SectionTransition>

      {/* 4. Experience & Internships Section with Prominent Rounded Card Stage */}
      <SectionTransition id="experience" sectionIndex={3}>
        <Experience />
      </SectionTransition>

      {/* 5. Selected Works Section (GSAP Pinned Horizontal Scroll) */}
      <FeaturedWork />

      {/* 6. Contact Section with Prominent Rounded Card Stage */}
      <SectionTransition id="contact" sectionIndex={4}>
        <Contact />
      </SectionTransition>
    </main>
  );
}

export default Home;
