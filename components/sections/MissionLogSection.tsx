"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Briefcase, GraduationCap } from "lucide-react";
import { AwsSbgBadge, RungtaBadge } from "@/components/ui/OrgBadges";
import { missionLogContent, type MissionEntry } from "@/data/content";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeading } from "@/components/ui/SectionHeading";

const kindStyles: Record<
  MissionEntry["kind"],
  { classes: string; icon: React.ReactNode }
> = {
  Experience: {
    classes:
      "border-[var(--lime)]/45 bg-[var(--lime)]/16 text-[var(--lime-text)]",
    icon: <Briefcase className="h-3.5 w-3.5" />,
  },
  Education: {
    classes: "border-[var(--ultra)]/50 bg-[var(--ultra)]/16 text-[var(--ultra)]",
    icon: <GraduationCap className="h-3.5 w-3.5" />,
  },
};

export function MissionLogSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const railRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduced) return;

    const ctx = gsap.context(() => {
      if (railRef.current) {
        gsap.fromTo(
          railRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 68%",
              end: "bottom 76%",
              scrub: 0.5,
            },
          }
        );
      }

      const cards = gsap.utils.toArray<HTMLElement>(".mission-log-item");
      cards.forEach((card) => {
        gsap.fromTo(
          card,
          { opacity: 0, y: 26 },
          {
            opacity: 1,
            y: 0,
            duration: 0.55,
            ease: "power2.out",
            scrollTrigger: {
              trigger: card,
              start: "top 84%",
              once: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="mission-log"
      className="relative scroll-mt-24 px-4 py-24 sm:px-6 lg:px-8 lg:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow={missionLogContent.eyebrow}
          headingPrefix={missionLogContent.headingPrefix}
          headingAccent={missionLogContent.headingAccent}
          subtitle={missionLogContent.subtitle}
        />

        <div className="relative pl-8 sm:pl-12">
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-3 top-2 w-px bg-[var(--border-glass)] sm:left-5"
          />
          <div
            ref={railRef}
            aria-hidden="true"
            className="absolute bottom-2 left-3 top-2 w-0.5 origin-top bg-gradient-to-b from-[var(--lime)] via-[var(--ultra)] to-[var(--coral)] shadow-[0_0_16px_rgba(198,255,61,0.4)] sm:left-5"
          />

          <div className="space-y-7">
            {missionLogContent.entries.map((entry, idx) => {
              const style = kindStyles[entry.kind];
              return (
                <div key={entry.id} className="mission-log-item relative">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[25px] top-6 flex h-4 w-4 items-center justify-center rounded-full border-2 border-[var(--lime)] bg-[var(--bg-page)] shadow-[0_0_14px_rgba(198,255,61,0.6)] sm:-left-[35px]"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--lime)]" />
                  </span>

                  <GlassCard
                    tilt={false}
                    glowColor={idx % 2 === 0 ? "lime" : "ultra"}
                    className="p-6"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="font-mono-label text-xs text-[var(--lime-text)]">
                        {entry.period}
                      </span>

                      <span
                        className={`font-mono-label inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[10px] ${style.classes}`}
                      >
                        {style.icon}
                        {entry.kind}
                      </span>
                    </div>

                    <h3 className="mt-3 font-display text-xl font-extrabold text-[var(--fg-page)]">
                      {entry.title}
                    </h3>
                    <div className="mt-1 flex items-center gap-2">
                      {entry.organization.includes("AWS") ? (
                        <AwsSbgBadge className="h-4 w-4 shrink-0" />
                      ) : entry.organization.includes("Rungta") ? (
                        <RungtaBadge className="h-4 w-4 shrink-0" />
                      ) : null}
                      <p className="text-xs font-semibold text-[var(--ultra)]">
                        {entry.organization}
                      </p>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">
                      {entry.description}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {entry.tags.map((tag) => (
                        <span
                          key={tag}
                          className="font-mono-label rounded-md border border-[var(--border-glass)] bg-[var(--surface-2)]/70 px-2.5 py-1 text-[10px] text-[var(--muted)]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </GlassCard>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
