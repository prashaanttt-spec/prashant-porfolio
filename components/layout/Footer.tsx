"use client";

import React from "react";
import { motion } from "framer-motion";
import { Rocket } from "lucide-react";
import { siteConfig } from "@/data/content";
import { AstronautLogo } from "@/components/brand/AstronautLogo";
import {
  GithubIcon,
  InstagramIcon,
  LinkedinIcon,
} from "@/components/ui/BrandIcons";
import { useLenisScroll } from "@/components/providers/LenisProvider";
import { MagneticButton } from "@/components/ui/MagneticButton";

export function Footer() {
  const { scrollTo } = useLenisScroll();

  return (
    <footer className="relative border-t border-[var(--border-glass)] px-4 py-14 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-8 sm:flex-row">
        <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:text-left">
          <AstronautLogo size={84} />
          <div>
            <p className="font-display text-lg font-extrabold text-[var(--fg-page)]">
              {siteConfig.name}
            </p>
            <p className="mt-1 font-mono-label text-[11px] text-[var(--lime-text)]">
              Video Editor • Developer • Cloud Enthusiast
            </p>
            <p className="mt-2 font-mono-label text-[10px] text-[var(--muted)]">
              © {new Date().getFullYear()} {siteConfig.name} • {siteConfig.location}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <a
            href={siteConfig.links.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-glass)] bg-[var(--surface)]/80 text-[var(--muted)] transition hover:border-[var(--lime)] hover:text-[var(--lime-text)]"
          >
            <GithubIcon className="h-4 w-4" />
          </a>
          <a
            href={siteConfig.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-glass)] bg-[var(--surface)]/80 text-[var(--muted)] transition hover:border-[var(--ultra)] hover:text-[var(--ultra)]"
          >
            <LinkedinIcon className="h-4 w-4" />
          </a>
          <a
            href={siteConfig.links.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-glass)] bg-[var(--surface)]/80 text-[var(--muted)] transition hover:border-[var(--coral)] hover:text-[var(--coral)]"
          >
            <InstagramIcon className="h-4 w-4" />
          </a>

          <MagneticButton
            onClick={() => scrollTo("#top")}
            ariaLabel="Back to top"
            className="group ml-1 inline-flex items-center gap-2 rounded-full border border-[var(--lime)]/45 bg-[var(--surface)]/90 px-5 py-2.5 font-mono-label text-[11px] font-bold text-[var(--fg-page)] transition hover:border-[var(--lime)] hover:bg-[var(--lime)] hover:text-[#0B0A10]"
          >
            <span>Back to top</span>
            <motion.span
              animate={{ y: [0, -3, 0], x: [0, 1.5, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
              className="inline-flex text-[var(--coral)] group-hover:text-[#0B0A10]"
            >
              <Rocket className="h-3.5 w-3.5" />
            </motion.span>
          </MagneticButton>
        </div>
      </div>
    </footer>
  );
}
