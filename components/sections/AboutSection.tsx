"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MapPin } from "lucide-react";
import { aboutContent } from "@/data/content";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface AboutSectionProps {
  aboutImage: string | null;
}

export function AboutSection({ aboutImage }: AboutSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const numRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduced) {
      aboutContent.stats.forEach((stat, idx) => {
        const el = numRefs.current[idx];
        if (el) el.textContent = `${stat.value}${stat.suffix}`;
      });
      return;
    }

    const ctx = gsap.context(() => {
      aboutContent.stats.forEach((stat, idx) => {
        const el = numRefs.current[idx];
        if (!el) return;
        const startVal = stat.value > 100 ? stat.value - 26 : 0;
        const counter = { val: startVal };

        gsap.to(counter, {
          val: stat.value,
          duration: 1.35,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            once: true,
          },
          onUpdate: () => {
            el.textContent = `${Math.round(counter.val)}${stat.suffix}`;
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative scroll-mt-24 px-4 py-24 sm:px-6 lg:px-8 lg:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow={aboutContent.eyebrow}
          headingPrefix={aboutContent.headingPrefix}
          headingAccent={aboutContent.headingAccent}
        />

        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Portrait Frame with gentle float + animated gradient border */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5"
          >
            <div className="animate-float-gentle relative mx-auto max-w-sm">
              <div
                aria-hidden="true"
                className="animate-spin-slow absolute -inset-[2px] rounded-[1.9rem] opacity-85"
                style={{
                  background:
                    "conic-gradient(from 0deg, var(--lime), var(--ultra), var(--coral), var(--lime))",
                }}
              />
              <div
                aria-hidden="true"
                className="absolute -inset-4 rounded-[2.2rem] bg-gradient-to-tr from-[var(--lime)]/20 via-[var(--ultra)]/25 to-[var(--coral)]/15 blur-2xl"
              />

              <GlassCard
                tilt
                glowColor="ultra"
                className="rounded-[1.8rem] border-0 p-2.5"
              >
                <div className="relative aspect-[4/4.6] overflow-hidden rounded-[1.3rem] bg-[var(--surface)]">
                  {aboutImage ? (
                    <Image
                      src={aboutImage}
                      alt="Prashant Singh Mandal, B.Tech CSE student, video editor and developer"
                      fill
                      sizes="(max-width: 768px) 90vw, 380px"
                      className="object-cover object-[50%_38%]"
                    />
                  ) : (
                    <Image
                      src="/images/prashant-hero-placeholder.svg"
                      alt="Portrait placeholder — add /public/images/prashant-about.jpg"
                      fill
                      sizes="(max-width: 768px) 90vw, 380px"
                      className="object-contain p-6"
                    />
                  )}

                  <div className="absolute inset-x-3 bottom-3 flex items-center justify-between rounded-xl border border-[var(--border-glass)] bg-[#0B0A10]/85 px-3.5 py-2.5 backdrop-blur-md">
                    <div className="flex items-center gap-2 font-mono-label text-[11px] text-[#F4F1EA]">
                      <MapPin className="h-3.5 w-3.5 text-[#C6FF3D]" />
                      <span>{aboutContent.locationBadge}</span>
                    </div>
                    <span className="h-2 w-2 rounded-full bg-[#C6FF3D] shadow-[0_0_10px_#C6FF3D]" />
                  </div>
                </div>
              </GlassCard>
            </div>
          </motion.div>

          {/* Summary + Real Count-up Stats */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="flex flex-col gap-7 lg:col-span-7"
          >
            <p className="text-base leading-relaxed text-[var(--fg-page)]/90 sm:text-xl sm:leading-relaxed">
              {aboutContent.summary}
            </p>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {aboutContent.stats.map((stat, idx) => (
                <GlassCard
                  key={stat.label}
                  tilt
                  glowColor={idx === 0 ? "lime" : idx === 1 ? "coral" : "ultra"}
                  className="p-5"
                >
                  <span
                    ref={(el) => {
                      numRefs.current[idx] = el;
                    }}
                    className="font-display aura-gradient-text block text-3xl font-extrabold sm:text-4xl"
                  >
                    {stat.value}
                    {stat.suffix}
                  </span>
                  <span className="mt-1.5 font-mono-label block text-[11px] text-[var(--muted)]">
                    {stat.label}
                  </span>
                </GlassCard>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
