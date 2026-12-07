"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Download, Menu, Moon, Sun, X } from "lucide-react";
import { navLinks, siteConfig } from "@/data/content";
import { useTheme } from "@/components/providers/ThemeProvider";
import { useLenisScroll } from "@/components/providers/LenisProvider";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { AstronautLogo } from "@/components/brand/AstronautLogo";

export function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const { scrollTo } = useLenisScroll();
  const [activeId, setActiveId] = useState<string>("");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const sectionIds = navLinks.map((l) => l.href.replace("#", ""));
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(`#${entry.target.id}`);
          }
        }
      },
      { rootMargin: "-36% 0px -54% 0px", threshold: 0 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLElement>, href: string) => {
    e.preventDefault();
    setMobileOpen(false);
    scrollTo(href);
  };

  return (
    <header className="fixed inset-x-0 top-4 z-50 px-4 sm:px-6">
      <nav
        aria-label="Primary navigation"
        className="glass-nav mx-auto flex max-w-6xl items-center justify-between rounded-full px-3 py-2 sm:px-5"
      >
        <a
          href="#top"
          onClick={(e) => handleNavClick(e, "#top")}
          aria-label="Prashant Singh Mandal — Back to top"
          className="flex items-center gap-3 rounded-full py-0.5 pr-2 focus-visible:outline-2 focus-visible:outline-[var(--lime)]"
        >
          <AstronautLogo size={40} />
          <span className="hidden whitespace-nowrap font-display text-sm font-bold tracking-tight text-[var(--fg-page)] sm:inline">
            Prashant Singh Mandal
          </span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map((item) => {
            const isActive = activeId === item.href;
            return (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={`font-mono-label relative rounded-full px-3.5 py-1.5 text-[11px] transition-colors focus-visible:outline-2 focus-visible:outline-[var(--lime)] ${
                    isActive
                      ? "text-[#0B0A10]"
                      : "text-[var(--muted)] hover:text-[var(--fg-page)]"
                  }`}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 z-0 rounded-full bg-[var(--lime)]"
                    />
                  ) : null}
                  <span className="relative z-10">{item.label}</span>
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
            }
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-glass)] bg-[var(--surface)]/80 text-[var(--fg-page)] transition hover:border-[var(--lime)] focus-visible:outline-2 focus-visible:outline-[var(--lime)]"
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4 text-[var(--lime)]" />
            ) : (
              <Moon className="h-4 w-4 text-[var(--ultra)]" />
            )}
          </button>

          <MagneticButton
            href={siteConfig.resumeUrl}
            download="Prashant-Singh-Mandal-Resume.pdf"
            className="font-mono-label hidden items-center gap-1.5 rounded-full border border-[var(--lime)]/55 bg-[var(--lime)] px-4 py-2 text-[11px] font-bold text-[#0B0A10] transition hover:brightness-105 sm:inline-flex"
          >
            <Download className="h-3.5 w-3.5" />
            Resume
          </MagneticButton>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-glass)] bg-[var(--surface)]/80 text-[var(--fg-page)] lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="mx-auto mt-2 max-w-6xl rounded-2xl border border-[var(--border-glass)] bg-[var(--bg-page)]/96 p-4 shadow-2xl backdrop-blur-2xl lg:hidden"
          >
            <ul className="flex flex-col gap-1">
              {navLinks.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className="font-mono-label flex items-center justify-between rounded-xl px-3.5 py-2.5 text-xs text-[var(--fg-page)] transition hover:bg-[var(--surface)]"
                  >
                    <span>{item.label}</span>
                    <span className="text-[var(--lime)]">→</span>
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-3 border-t border-[var(--border-glass)] pt-3">
              <a
                href={siteConfig.resumeUrl}
                download="Prashant-Singh-Mandal-Resume.pdf"
                className="font-mono-label flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--lime)] px-4 py-2.5 text-xs font-bold text-[#0B0A10]"
              >
                <Download className="h-4 w-4" />
                Download Resume
              </a>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
