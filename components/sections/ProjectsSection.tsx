"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, FolderGit2 } from "lucide-react";
import { projectsContent, type ProjectCategory } from "@/data/content";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] =
    useState<ProjectCategory>("All");

  const filtered =
    selectedCategory === "All"
      ? projectsContent.items
      : projectsContent.items.filter(
          (item) => item.category === selectedCategory
        );

  return (
    <section
      id="projects"
      className="relative scroll-mt-24 px-4 py-24 sm:px-6 lg:px-8 lg:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow={projectsContent.eyebrow}
            headingPrefix={projectsContent.headingPrefix}
            headingAccent={projectsContent.headingAccent}
            subtitle={projectsContent.subtitle}
          />

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="mb-12 inline-flex flex-wrap gap-1.5 self-start rounded-full border border-[var(--border-glass)] bg-[var(--surface)]/80 p-1.5 backdrop-blur-md lg:self-auto"
          >
            {projectsContent.categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`font-label relative rounded-full px-4 py-1.5 text-[11px] transition-colors focus-visible:outline-2 focus-visible:outline-[var(--lime)] ${
                    active
                      ? "text-[#0B0A10]"
                      : "text-[var(--muted)] hover:text-[var(--fg-page)]"
                  }`}
                >
                  {active ? (
                    <motion.span
                      layoutId="project-filter-pill"
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                      className="absolute inset-0 z-0 rounded-full bg-[var(--lime)]"
                    />
                  ) : null}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>
        </div>

        <motion.div layout className="grid gap-6 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, idx) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 20, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.32, delay: idx * 0.04 }}
              >
                <GlassCard
                  tilt={!project.isGhost}
                  glowColor={
                    project.isGhost
                      ? "ultra"
                      : idx % 2 === 0
                        ? "lime"
                        : "coral"
                  }
                  className={`flex h-full flex-col p-6 sm:p-7 ${
                    project.isGhost
                      ? "border-dashed border-[var(--ultra)]/50 bg-[var(--surface)]/45"
                      : ""
                  }`}
                >
                  {project.isGhost ? (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 overflow-hidden"
                    >
                      <div className="animate-shimmer h-full w-1/2 bg-gradient-to-r from-transparent via-[var(--ultra)]/10 to-transparent" />
                    </div>
                  ) : null}

                  <div className="mb-4 flex items-center justify-between gap-3">
                    <span
                      className={`font-label rounded-full border px-3 py-1 text-[10px] ${
                        project.isGhost
                          ? "border-[var(--ultra)]/50 bg-[var(--ultra)]/18 text-[var(--ultra)]"
                          : "border-[var(--border-glass)] bg-[var(--surface-2)] text-[var(--lime-text)]"
                      }`}
                    >
                      {project.isGhost ? "SOON" : project.category}
                    </span>
                    <span className="text-xs font-semibold text-[var(--muted)]">
                      0{idx + 1}
                    </span>
                  </div>

                  <h3 className="font-display text-xl font-extrabold text-[var(--fg-page)] sm:text-2xl">
                    {project.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">
                    {project.description}
                  </p>

                  <ul className="mt-4 flex-1 space-y-2 border-t border-[var(--border-glass)] pt-4">
                    {project.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex items-start gap-2 text-xs leading-relaxed text-[var(--fg-page)]/85"
                      >
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--lime-text)]" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-label rounded-md border border-[var(--border-glass)] bg-[var(--surface-2)]/80 px-2.5 py-1 text-[10px] text-[var(--muted)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {project.githubUrl ? (
                    <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[var(--border-glass)] pt-4">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-label inline-flex items-center gap-1.5 rounded-full border border-[var(--border-glass)] bg-[var(--surface-2)] px-4 py-2 text-[11px] text-[var(--fg-page)] transition hover:border-[var(--lime)] hover:text-[var(--lime-text)]"
                      >
                        <FolderGit2 className="h-3.5 w-3.5" />
                        GitHub
                      </a>
                    </div>
                  ) : null}
                </GlassCard>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        <p className="mt-8 text-center text-sm font-medium text-[var(--muted)]">
          More to come.
        </p>
      </div>
    </section>
  );
}
