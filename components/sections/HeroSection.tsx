"use client";

import React, { useEffect, useRef, useState, useSyncExternalStore } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Cloud,
  Download,
  Play,
  Sparkles,
} from "lucide-react";
import { AwsSbgBadge, RungtaBadge } from "@/components/ui/OrgBadges";
import { InstagramIcon } from "@/components/ui/BrandIcons";
import { heroContent, siteConfig } from "@/data/content";
import { useLenisScroll } from "@/components/providers/LenisProvider";
import { MagneticButton } from "@/components/ui/MagneticButton";

const heroCanvasFallback = (
  <div
    aria-hidden="true"
    className="absolute inset-0 bg-[radial-gradient(circle_at_75%_35%,rgba(198,255,61,0.10),transparent_45%),radial-gradient(circle_at_20%_75%,rgba(123,92,255,0.14),transparent_45%)]"
  />
);

const HeroCanvas = dynamic(
  () => import("@/components/sections/HeroCanvas").then((m) => m.HeroCanvas),
  {
    ssr: false,
    loading: () => heroCanvasFallback,
  }
);

const subscribeToViewport = (callback: () => void) => {
  const mediaQuery = window.matchMedia("(max-width: 767px)");
  mediaQuery.addEventListener("change", callback);
  return () => mediaQuery.removeEventListener("change", callback);
};

const getIsMobileViewport = () =>
  window.matchMedia("(max-width: 767px)").matches;
const getServerIsMobileViewport = () => true;

interface HeroSectionProps {
  heroImage: string;
  heroIsPlaceholder: boolean;
}

const orbitingItems = [
  {
    id: "python",
    posDesktop: "-left-4 top-[18%]",
    posMobile: "left-0 top-[14%]",
    accent: "border-[var(--lime)]/55 text-[var(--lime-text)]",
    icon: <span className="text-xs font-bold">Py</span>,
    showOnMobile: true,
  },
  {
    id: "aws",
    posDesktop: "right-0 top-[12%]",
    posMobile: "right-0 top-[12%]",
    accent: "border-[var(--ultra)]/60 text-[var(--ultra)]",
    icon: <span className="text-[11px] font-bold">AWS</span>,
    showOnMobile: true,
  },
  {
    id: "play",
    posDesktop: "-right-5 top-[54%]",
    posMobile: "right-1 bottom-[18%]",
    accent: "border-[var(--coral)]/60 text-[var(--coral)]",
    icon: <Play className="h-4 w-4 fill-current" />,
    showOnMobile: true,
  },
  {
    id: "cloud",
    posDesktop: "-left-6 bottom-[22%]",
    posMobile: "",
    accent: "border-[var(--lime)]/55 text-[var(--lime-text)]",
    icon: <Cloud className="h-4 w-4" />,
    showOnMobile: false,
  },
];

export function HeroSection({
  heroImage,
  heroIsPlaceholder,
}: HeroSectionProps) {
  const { scrollTo } = useLenisScroll();
  const isMobileViewport = useSyncExternalStore(
    subscribeToViewport,
    getIsMobileViewport,
    getServerIsMobileViewport
  );
  const [roleIndex, setRoleIndex] = useState(0);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 160, damping: 22 });
  const smoothY = useSpring(mouseY, { stiffness: 160, damping: 22 });

  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduced) return;

    const timer = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % heroContent.roles.length);
    }, 2400);

    return () => window.clearInterval(timer);
  }, []);

  const handleHeroMove = (e: React.MouseEvent<HTMLElement>) => {
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !window.matchMedia("(pointer: fine)").matches ||
      !stageRef.current
    ) {
      return;
    }

    const rect = stageRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;

    mouseX.set(nx * 24);
    mouseY.set(ny * 20);
    setTilt({ rx: -ny * 7, ry: nx * 8 });
  };

  const handleHeroLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    setTilt({ rx: 0, ry: 0 });
  };

  return (
    <section
      ref={stageRef}
      id="top"
      onMouseMove={handleHeroMove}
      onMouseLeave={handleHeroLeave}
      className="relative flex min-h-screen items-center overflow-hidden px-4 pb-16 pt-28 sm:px-6 lg:px-8"
    >
      <div className="pointer-events-none absolute inset-0 z-0 opacity-55 lg:opacity-100">
        {isMobileViewport ? heroCanvasFallback : <HeroCanvas />}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[var(--bg-page)] to-transparent"
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-6xl">
        <div className="relative grid items-center gap-10 lg:grid-cols-12 lg:gap-6">
          {/* Big outlined name BEHIND the right-side cutout photo on desktop */}
          <div
            aria-hidden="true"
            className="pointer-events-none hidden select-none lg:absolute lg:inset-x-0 lg:top-1/2 lg:z-10 lg:block lg:-translate-y-[55%]"
          >
            <div className="font-display text-[clamp(3.2rem,8vw,7.4rem)] font-extrabold leading-[0.9] tracking-[-0.04em]">
              <div className="text-outline-hero">{heroContent.firstName}</div>
              <div className="text-outline-lime pl-[14%] opacity-70">
                {heroContent.lastName}
              </div>
            </div>
          </div>

          {/* Cutout Photo Right (Desktop) / Top (Mobile) */}
          <div className="order-1 flex justify-center lg:order-2 lg:col-span-5 lg:justify-end">
            <motion.div
              style={{
                x: smoothX,
                y: smoothY,
                transform: `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                transition: "transform 240ms cubic-bezier(0.22, 1, 0.36, 1)",
              }}
              className="relative z-20 flex w-[min(240px,calc(100vw-64px))] items-center justify-center sm:w-[290px] lg:w-[370px]"
            >
              <div
                aria-hidden="true"
                className="animate-spin-slow absolute inset-4 rounded-full p-[3px] opacity-85 lg:inset-3"
                style={{
                  background:
                    "conic-gradient(from 0deg, var(--lime), var(--ultra), var(--coral), var(--lime))",
                }}
              >
                <div className="h-full w-full rounded-full bg-[var(--bg-page)]/90" />
              </div>

              <motion.div
                aria-hidden="true"
                className="absolute inset-6 rounded-full bg-gradient-to-tr from-[var(--lime)]/25 via-[var(--ultra)]/30 to-[var(--coral)]/20 blur-2xl"
                animate={
                  shouldReduceMotion
                    ? undefined
                    : { opacity: [0.45, 0.8, 0.45], scale: [0.94, 1.08, 0.94] }
                }
                transition={{
                  duration: 5.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
              <motion.div
                aria-hidden="true"
                className="absolute -left-3 top-[36%] text-[var(--coral)]"
                animate={
                  shouldReduceMotion
                    ? undefined
                    : { y: [0, -8, 0], rotate: [0, 20, 0] }
                }
                transition={{
                  duration: 4.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <Sparkles className="h-4 w-4" />
              </motion.div>
              <motion.div
                aria-hidden="true"
                className="absolute -right-2 top-[68%] text-[var(--lime)]"
                animate={
                  shouldReduceMotion
                    ? undefined
                    : { y: [0, 7, 0], rotate: [0, -25, 0] }
                }
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <Sparkles className="h-3.5 w-3.5" />
              </motion.div>

              {/* Bottom edge faded with mask gradient + zoomed dynamic entrance & float */}
              <motion.div
                initial={{ opacity: 0, scale: 0.88, y: 28 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="relative z-20 aspect-[4/4.85] w-full overflow-hidden"
                style={{
                  WebkitMaskImage:
                    "linear-gradient(to bottom, black 72%, transparent 100%)",
                  maskImage:
                    "linear-gradient(to bottom, black 72%, transparent 100%)",
                }}
              >
                <motion.div
                  animate={{
                    y: [0, -10, 0],
                    rotate: [0, 0.9, 0, -0.9, 0],
                  }}
                  whileHover={{ scale: 1.05 }}
                  transition={{
                    y: { duration: 5.2, repeat: Infinity, ease: "easeInOut" },
                    rotate: { duration: 6.8, repeat: Infinity, ease: "easeInOut" },
                    scale: { duration: 0.3, ease: "easeOut" },
                  }}
                  className="relative h-full w-full"
                >
                  <Image
                    src={heroImage}
                    alt={heroContent.photoAlt}
                    fill
                    priority
                    sizes="(max-width: 640px) 240px, (max-width: 1024px) 290px, 370px"
                    className={`object-contain object-bottom transition-[filter] duration-300 ${
                      heroIsPlaceholder
                        ? "drop-shadow-[0_0_26px_rgba(123,92,255,0.4)]"
                        : "origin-bottom scale-[1.52] translate-x-16 sm:translate-x-20 lg:translate-x-24 drop-shadow-[0_0_28px_rgba(198,255,61,0.42)] hover:drop-shadow-[0_0_38px_rgba(123,92,255,0.65)]"
                    }`}
                  />
                </motion.div>
              </motion.div>

              {orbitingItems.map((orb, idx) => (
                <motion.div
                  key={orb.id}
                  aria-hidden="true"
                  animate={{ y: [0, idx % 2 === 0 ? -7 : 7, 0] }}
                  transition={{
                    duration: 3.4 + idx * 0.45,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  style={{ x: smoothX, y: smoothY }}
                  className={`glass-card absolute z-30 flex h-10 w-10 items-center justify-center rounded-xl border ${orb.accent} ${
                    orb.showOnMobile
                      ? `${orb.posMobile} lg:${orb.posDesktop}`
                      : `hidden lg:flex ${orb.posDesktop}`
                  }`}
                >
                  {orb.icon}
                </motion.div>
              ))}
              <motion.a
                href={siteConfig.links.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open Prashant's Instagram profile"
                animate={
                  shouldReduceMotion
                    ? undefined
                    : { y: [0, -10, 0], rotate: [0, 12, 0, -12, 0] }
                }
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="glass-card absolute left-0 top-[58%] z-40 flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--coral)]/65 text-[var(--coral)] shadow-[0_0_22px_rgba(255,92,122,0.24)] transition hover:border-[var(--lime)] hover:text-[var(--lime)] focus-visible:outline-2 focus-visible:outline-[var(--lime)] lg:-left-4 lg:top-[56%]"
              >
                <InstagramIcon className="h-5 w-5" />
              </motion.a>
            </motion.div>
          </div>

          {/* Left Column Text */}
          <div className="order-2 relative z-20 flex flex-col items-center text-center lg:order-1 lg:col-span-7 lg:items-start lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="mb-5 inline-flex items-center gap-2 rounded-full border border-[var(--border-glass)] bg-[var(--surface)]/85 px-3.5 py-1.5 backdrop-blur-md"
            >
              <AwsSbgBadge className="h-4 w-4 shrink-0" />
              <RungtaBadge className="h-4 w-4 shrink-0" />
              <span className="font-label text-[11px] text-[var(--lime-text)]">
                {heroContent.badge}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.06 }}
              className="font-display text-[clamp(2.5rem,5.4vw,4.5rem)] font-extrabold leading-[1.02] text-[var(--fg-page)]"
            >
              {heroContent.firstName}{" "}
              <span className="font-serif-accent aura-gradient-text">
                {heroContent.lastName}
              </span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.14 }}
              className="mt-5 flex flex-wrap items-center justify-center gap-3 lg:justify-start"
            >
              <div className="relative inline-flex h-8 min-w-[168px] items-center justify-center overflow-hidden rounded-full border border-[var(--lime)]/45 bg-[var(--surface)]/85 px-4">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={heroContent.roles[roleIndex]}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.28 }}
                    className="font-label text-[11px] leading-none text-[var(--lime-text)]"
                  >
                    {heroContent.roles[roleIndex]}
                  </motion.span>
                </AnimatePresence>
              </div>
              <span className="text-xs font-medium text-[var(--muted)]">
                {heroContent.roles.join(" • ")}
              </span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.2 }}
              className="mt-5 max-w-xl text-sm leading-relaxed text-[var(--muted)] sm:text-base"
            >
              {heroContent.subtitle}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.28 }}
              className="mt-8 flex flex-wrap items-center justify-center gap-4 lg:justify-start"
            >
              <MagneticButton
                href={heroContent.primaryCta.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo(heroContent.primaryCta.href);
                }}
                className="font-label inline-flex items-center gap-2 rounded-full bg-[var(--lime)] px-7 py-3.5 text-xs text-[#0B0A10] shadow-[0_0_30px_rgba(198,255,61,0.3)] transition hover:brightness-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--lime)]"
              >
                {heroContent.primaryCta.label}
                <ArrowUpRight className="h-4 w-4" />
              </MagneticButton>

              <MagneticButton
                href={heroContent.resumeCta.href}
                download="Prashant-Singh-Mandal-Resume.pdf"
                className="font-label inline-flex items-center gap-2 rounded-full border border-[var(--border-glass)] bg-[var(--surface)]/75 px-7 py-3.5 text-xs text-[var(--fg-page)] transition hover:border-[var(--ultra)] hover:text-[var(--lime-text)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ultra)]"
              >
                <Download className="h-4 w-4" />
                {heroContent.resumeCta.label}
              </MagneticButton>
            </motion.div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.65, duration: 0.5 }}
          className="mt-14 flex justify-center lg:justify-start"
        >
          <button
            type="button"
            onClick={() => scrollTo("#about")}
            className="group inline-flex items-center gap-3 text-xs text-[var(--muted)] transition hover:text-[var(--lime-text)]"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-glass)] bg-[var(--surface)]/80 transition group-hover:border-[var(--lime)]">
              <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
            </span>
            <span className="font-label text-[11px]">Scroll to explore</span>
          </button>
        </motion.div>
      </div>
    </section>
  );
}
