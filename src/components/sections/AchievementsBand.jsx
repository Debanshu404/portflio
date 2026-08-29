import React from "react";
import { Award, CheckCircle2, Gauge, GitBranch, ShieldCheck } from "lucide-react";
import { GlassCard } from "@/components/shared/GlassCard";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { primaryStats, secondaryMetrics } from "@/data/achievements";

export function AchievementsBand() {
  return (
    <section className="relative py-20 bg-[#F4F4F0] border-y border-black/[0.06]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Section Tag */}
        <ScrollReveal className="text-center mb-12">
          <div className="inline-flex items-center gap-2 font-mono text-xs text-[#E1602A] mb-2 font-medium">
            <Gauge className="h-3.5 w-3.5" />
            <span>02 // STRUCTURED OUTCOMES</span>
          </div>
          <h2 className="editorial-headline text-3xl sm:text-4xl font-bold">
            Measurable Engineering Impact
          </h2>
        </ScrollReveal>

        {/* 4 Primary Stat Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {primaryStats.map((stat, idx) => (
            <ScrollReveal key={idx} delay={idx * 0.06}>
              <div className="editorial-card h-full p-6 flex flex-col justify-between bg-white">
                <div>
                  <div className="flex items-baseline justify-between mb-2">
                    <span className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-black">
                      {stat.value}
                    </span>
                    <span className="font-mono text-[11px] font-semibold text-[#E1602A]">
                      0{idx + 1}
                    </span>
                  </div>
                  <h3 className="font-display text-base font-bold text-zinc-900 leading-snug">
                    {stat.label}
                  </h3>
                </div>
                <p className="text-xs text-zinc-500 font-sans leading-relaxed mt-3 pt-3 border-t border-black/[0.04]">
                  {stat.description}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Supporting Metrics Strip */}
        <ScrollReveal delay={0.25} className="mt-8">
          <div className="rounded-2xl border border-black/[0.08] bg-white p-5 shadow-sm">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-sans text-zinc-700">
              
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-teal-600 flex-shrink-0" />
                <span className="font-medium">{secondaryMetrics.efficiency}</span>
              </div>

              <div className="hidden md:block h-4 w-px bg-black/10" />

              <div className="flex items-center gap-2.5">
                <Award className="h-4 w-4 text-[#E1602A] flex-shrink-0" />
                <span>
                  <strong className="text-black font-semibold">{secondaryMetrics.certCount}:</strong>{" "}
                  {secondaryMetrics.certifications.join(", ")}
                </span>
              </div>

              <div className="hidden md:block h-4 w-px bg-black/10" />

              <div className="flex items-center gap-2.5 text-zinc-600">
                <GitBranch className="h-4 w-4 text-zinc-400 flex-shrink-0" />
                <span>{secondaryMetrics.agile}</span>
              </div>

            </div>
          </div>
        </ScrollReveal>

      </div>
    </section>
  );
}
