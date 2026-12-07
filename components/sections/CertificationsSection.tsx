"use client";

import React from "react";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { IbmBadge, MicrosoftBadge } from "@/components/ui/OrgBadges";
import { certificationsContent } from "@/data/content";
import { GlassCard } from "@/components/ui/GlassCard";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function CertificationsSection() {
  return (
    <section
      id="certifications"
      className="relative scroll-mt-24 px-4 py-24 sm:px-6 lg:px-8 lg:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow={certificationsContent.eyebrow}
          headingPrefix={certificationsContent.headingPrefix}
          headingAccent={certificationsContent.headingAccent}
          subtitle={certificationsContent.subtitle}
        />

        <div className="grid gap-6 md:grid-cols-2">
          {certificationsContent.items.map((cert, idx) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
            >
              <GlassCard
                tilt
                glowColor={idx % 2 === 0 ? "lime" : "ultra"}
                className="flex h-full flex-col justify-between p-6 sm:p-7"
              >
                <div>
                  <div className="mb-4 flex items-center justify-between gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--lime)]/45 bg-[var(--lime)]/12">
                      {idx === 0 ? (
                        <IbmBadge className="h-6 w-6" />
                      ) : (
                        <MicrosoftBadge className="h-5 w-5" />
                      )}
                    </span>
                    <span className="font-label rounded-full border border-[var(--border-glass)] bg-[var(--surface-2)] px-3 py-1 text-[10px] text-[var(--muted)]">
                      ID: {cert.credentialId}
                    </span>
                  </div>

                  <h3 className="font-display text-xl font-extrabold text-[var(--fg-page)]">
                    {cert.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
                    {cert.courseNote}
                  </p>
                </div>

                <div className="mt-6 border-t border-[var(--border-glass)] pt-4">
                  <a
                    href={cert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-label inline-flex items-center gap-2 rounded-full bg-[var(--lime)] px-5 py-2.5 text-[11px] text-[#0B0A10] transition hover:brightness-105"
                  >
                    Verify on Coursera
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
