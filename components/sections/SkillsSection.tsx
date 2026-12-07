"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Braces,
  Captions,
  Cloud,
  Code2,
  Cpu,
  Film,
  GitBranch,
  Plus,
  Sparkles,
  Terminal,
  Video,
} from "lucide-react";
import { skillsContent, type SkillItem } from "@/data/content";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeading } from "@/components/ui/SectionHeading";

function getSkillIcon(name: string) {
  const lower = name.toLowerCase();
  if (lower.includes("python")) return <Terminal className="h-5 w-5" />;
  if (lower.includes("oop")) return <Braces className="h-5 w-5" />;
  if (lower.includes("procedural")) return <Cpu className="h-5 w-5" />;
  if (lower.includes("html")) return <Code2 className="h-5 w-5" />;
  if (lower.includes("git")) return <GitBranch className="h-5 w-5" />;
  if (lower.includes("aws")) return <Cloud className="h-5 w-5" />;
  if (lower.includes("creation")) return <Video className="h-5 w-5" />;
  if (lower.includes("editing")) return <Film className="h-5 w-5" />;
  if (lower.includes("subtitle")) return <Captions className="h-5 w-5" />;
  if (lower.includes("motion")) return <Sparkles className="h-5 w-5" />;
  return <Plus className="h-5 w-5" />;
}

const accentStyles: Record<
  SkillItem["accent"],
  { border: string; text: string; bg: string }
> = {
  lime: {
    border: "border-[var(--lime)]/50",
    text: "text-[var(--lime-text)]",
    bg: "bg-[var(--lime)]/14",
  },
  ultra: {
    border: "border-[var(--ultra)]/50",
    text: "text-[var(--ultra)]",
    bg: "bg-[var(--ultra)]/14",
  },
  coral: {
    border: "border-[var(--coral)]/50",
    text: "text-[var(--coral)]",
    bg: "bg-[var(--coral)]/14",
  },
};

function SkillGroup({
  title,
  badge,
  items,
  glowColor,
}: {
  title: string;
  badge: string;
  items: SkillItem[];
  glowColor: "lime" | "coral";
}) {
  return (
    <GlassCard tilt={false} glowColor={glowColor} className="p-6 sm:p-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-glass)] pb-4">
        <h3 className="font-display text-2xl font-extrabold text-[var(--fg-page)]">
          {title}
        </h3>
        <span className="font-mono-label rounded-full border border-[var(--border-glass)] bg-[var(--surface-2)] px-3 py-1 text-[10px] text-[var(--lime-text)]">
          {badge}
        </span>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {items.map((skill, idx) => {
          const style = accentStyles[skill.accent];
          return (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              className="group flex items-center gap-3.5 rounded-xl border border-[var(--border-glass)] bg-[var(--surface)]/65 p-4 transition hover:border-[var(--border-hover)]"
            >
              <motion.div
                animate={{ y: [0, -4, 0] }}
                transition={{
                  duration: 3.2 + (idx % 3) * 0.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${style.border} ${style.bg} ${style.text} transition group-hover:scale-105`}
              >
                {getSkillIcon(skill.name)}
              </motion.div>

              <div className="min-w-0 flex-1">
                <span className="block font-display text-sm font-bold text-[var(--fg-page)] sm:text-base">
                  {skill.name}
                </span>
                <span className="mt-0.5 block font-mono-label text-[10px] text-[var(--muted)]">
                  {skill.tag}
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </GlassCard>
  );
}

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="relative scroll-mt-24 px-4 py-24 sm:px-6 lg:px-8 lg:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow={skillsContent.eyebrow}
          headingPrefix={skillsContent.headingPrefix}
          headingAccent={skillsContent.headingAccent}
          subtitle={skillsContent.subtitle}
        />

        <div className="grid gap-8 lg:grid-cols-2">
          <SkillGroup
            title="Code & Cloud"
            badge="Engineering"
            items={skillsContent.codeAndCloud}
            glowColor="lime"
          />
          <SkillGroup
            title="Video"
            badge="Production"
            items={skillsContent.video}
            glowColor="coral"
          />
        </div>
      </div>
    </section>
  );
}
