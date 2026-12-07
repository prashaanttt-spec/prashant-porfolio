"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
  AudioLines,
  Clapperboard,
  ExternalLink,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  Scissors,
  Sparkles,
  Volume2,
  VolumeX,
} from "lucide-react";
import {
  siteConfig,
  skillsContent,
  videoWorkContent,
  type ReelItem,
} from "@/data/content";
import { GlassCard } from "@/components/ui/GlassCard";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface VideoWorkSectionProps {
  reelVideos: Record<string, string | null>;
  reelPosters: Record<string, string | null>;
}

function ReelCard({
  reel,
  index,
  videoSrc,
  posterSrc,
}: {
  reel: ReelItem;
  index: number;
  videoSrc: string;
  posterSrc: string | null;
}) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const isInViewportRef = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [playbackError, setPlaybackError] = useState("");

  const playVideo = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;

    void video
      .play()
      .then(() => {
        setPlaying(true);
        setPlaybackError("");
      })
      .catch(() => {
        setPlaying(false);
        setPlaybackError("This video couldn't be played. Check the local video file and try again.");
      });
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    const video = videoRef.current;
    if (!el || !video) return;

    if (!("IntersectionObserver" in window)) {
      video.src = videoSrc;
      video.load();
      return;
    }

    let sourceLoaded = false;
    const loadObserver = new IntersectionObserver(
      (entries) => {
        if (!sourceLoaded && entries.some((entry) => entry.isIntersecting)) {
          sourceLoaded = true;
          video.src = videoSrc;
          video.load();
          loadObserver.disconnect();
          if (isInViewportRef.current) playVideo();
        }
      },
      { rootMargin: "240px 0px" }
    );

    const playbackObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            isInViewportRef.current = true;
            if (sourceLoaded) playVideo();
          } else {
            isInViewportRef.current = false;
            if (sourceLoaded) {
              video.pause();
              setPlaying(false);
            }
          }
        }
      },
      { threshold: 0.45 }
    );

    loadObserver.observe(el);
    playbackObserver.observe(el);
    return () => {
      loadObserver.disconnect();
      playbackObserver.disconnect();
    };
  }, [playVideo, videoSrc]);

  useEffect(() => {
    const video = videoRef.current;
    const updateFullscreen = () => {
      setIsFullscreen(document.fullscreenElement === video);
    };

    document.addEventListener("fullscreenchange", updateFullscreen);
    return () => {
      document.removeEventListener("fullscreenchange", updateFullscreen);
    };
  }, [videoSrc]);

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    const video = videoRef.current;
    if (!video) return;
    const nextMuted = !muted;
    video.muted = nextMuted;
    setMuted(nextMuted);
    if (!nextMuted && video.paused) playVideo();
  };

  const togglePlay = (e: React.MouseEvent) => {
    e.stopPropagation();
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      playVideo();
    } else {
      video.pause();
      setPlaying(false);
    }
  };

  const toggleFullscreen = async (e: React.MouseEvent) => {
    e.stopPropagation();
    const video = videoRef.current;
    if (
      !video ||
      !document.fullscreenEnabled ||
      typeof video.requestFullscreen !== "function"
    ) {
      setPlaybackError("Fullscreen isn't available in this browser.");
      return;
    }

    try {
      if (document.fullscreenElement === video) {
        await document.exitFullscreen();
      } else {
        await video.requestFullscreen();
      }
    } catch {
      setPlaybackError("Fullscreen isn't available in this browser.");
    }
  };

  const staggerOffset = index % 2 === 1 ? "lg:mt-8" : "";

  return (
    <motion.div
      ref={containerRef}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.45, delay: index * 0.07 }}
      className={staggerOffset}
    >
      <GlassCard
        tilt
        glowColor="coral"
        data-cursor="play"
        className="group animate-float-gentle p-3.5"
        style={{ animationDelay: `${index * 0.45}s` }}
      >
        <div
          onClick={toggleMute}
          className="relative aspect-[9/16] w-full cursor-pointer overflow-hidden rounded-xl border border-[var(--border-glass)] bg-[#0B0A10]"
        >
          <video
            ref={videoRef}
            poster={posterSrc ?? undefined}
            muted={muted}
            loop
            playsInline
            controls={isFullscreen}
            preload="none"
            aria-label={reel.title}
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            onError={() => {
              setPlaying(false);
              setPlaybackError("This video file couldn't be loaded.");
            }}
            className={`h-full w-full object-cover ${
              isFullscreen ? "object-contain" : ""
            }`}
          />
          <div className="absolute inset-x-0 top-0 flex items-center justify-between gap-2 bg-gradient-to-b from-black/75 to-transparent px-3 pb-8 pt-3">
            <span className="font-label rounded-full border border-white/20 bg-black/35 px-2.5 py-1 text-[9px] text-white/85 backdrop-blur-md">
              REEL {reel.reelNumber}
            </span>
            <span className="font-label text-[9px] text-white/70">
              PLAYING ON SITE
            </span>
          </div>
          {playbackError ? (
            <p
              role="alert"
              className="absolute inset-x-3 bottom-14 rounded-lg bg-black/80 px-3 py-2 text-center text-[11px] text-white"
            >
              {playbackError}
            </p>
          ) : null}
          <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 bg-gradient-to-t from-black/90 via-black/55 to-transparent px-3 pb-3 pt-8">
            <button
              type="button"
              onClick={togglePlay}
              aria-label={playing ? "Pause reel" : "Play reel"}
              aria-pressed={playing}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/25 bg-black/65 text-white backdrop-blur-md transition hover:border-[var(--lime)] hover:text-[var(--lime)] focus-visible:outline-2 focus-visible:outline-[var(--lime)]"
            >
              {playing ? (
                <Pause className="h-3.5 w-3.5" />
              ) : (
                <Play className="ml-0.5 h-3.5 w-3.5" />
              )}
            </button>
            <button
              type="button"
              onClick={toggleMute}
              aria-label={muted ? "Unmute reel" : "Mute reel"}
              aria-pressed={!muted}
              className="flex h-9 items-center gap-1.5 rounded-full border border-white/25 bg-black/65 px-3 text-[10px] font-semibold text-white backdrop-blur-md transition hover:border-[var(--lime)] hover:text-[var(--lime)] focus-visible:outline-2 focus-visible:outline-[var(--lime)]"
            >
              {muted ? (
                <>
                  <VolumeX className="h-3.5 w-3.5 text-[#FF5C7A]" />
                  <span>Tap</span>
                </>
              ) : (
                <>
                  <Volume2 className="h-3.5 w-3.5 text-[#C6FF3D]" />
                  <span>Live</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={toggleFullscreen}
              aria-label={
                isFullscreen ? "Exit fullscreen" : "Enter fullscreen"
              }
              aria-pressed={isFullscreen}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/25 bg-black/65 text-white backdrop-blur-md transition hover:border-[var(--lime)] hover:text-[var(--lime)] focus-visible:outline-2 focus-visible:outline-[var(--lime)]"
            >
              {isFullscreen ? (
                <Minimize2 className="h-4 w-4" />
              ) : (
                <Maximize2 className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        <div className="mt-3.5 px-1">
          <h3 className="font-display text-base font-bold text-[var(--fg-page)]">
            {reel.title}
          </h3>
        </div>
      </GlassCard>
    </motion.div>
  );
}

function ReelLinkCard({ reel, index }: { reel: ReelItem; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.45, delay: index * 0.07 }}
      className={index % 2 === 1 ? "lg:mt-8" : ""}
    >
      <GlassCard className="flex min-h-52 h-full flex-col justify-between p-5 transition-transform duration-300 hover:-translate-y-1">
        <div className="flex items-center justify-between">
          <span className="font-label text-[10px] text-[var(--muted)]">
            REEL {reel.reelNumber}
          </span>
          <Clapperboard className="h-4 w-4 text-[var(--coral)]" />
        </div>
        <div className="py-6">
          <h3 className="font-display text-lg font-bold text-[var(--fg-page)]">
            {reel.title}
          </h3>
          <p className="mt-1 text-xs text-[var(--muted)]">
            Short-form video
          </p>
        </div>
        <a
          href={reel.url}
          target="_blank"
          rel="noopener noreferrer"
          className="font-label inline-flex w-fit items-center gap-2 rounded-full border border-[var(--coral)]/45 px-3.5 py-2 text-[10px] text-[var(--fg-page)] transition hover:border-[var(--coral)] hover:bg-[var(--coral)] hover:text-[#0B0A10] focus-visible:outline-2 focus-visible:outline-[var(--lime)]"
        >
          Watch on Instagram
          <ExternalLink className="h-3 w-3" />
        </a>
      </GlassCard>
    </motion.div>
  );
}

function InstagramGlyph() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      className="h-5 w-5"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function ReelShowcase() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="relative mb-10 overflow-hidden rounded-2xl border border-white/10 bg-[#0E0C14] shadow-[0_30px_90px_-40px_rgba(123,92,255,0.45)]">
      <header className="flex h-12 items-center justify-between gap-3 border-b border-white/10 bg-[#17141F] px-3 sm:px-5">
        <div className="flex min-w-0 items-center gap-2.5">
          <div className="flex gap-1.5" aria-hidden="true">
            <span className="h-2 w-2 rounded-full bg-[#FF5C7A]" />
            <span className="h-2 w-2 rounded-full bg-[#FFC857]" />
            <span className="h-2 w-2 rounded-full bg-[#C6FF3D]" />
          </div>
          <span className="font-label truncate text-[9px] text-white/85 sm:text-[10px]">
            EDITING WORKSPACE
          </span>
        </div>
        <span className="hidden font-mono text-[9px] text-white/40 sm:inline">
          SEQUENCE_001 • 9:16
        </span>
        <div className="flex shrink-0 items-center gap-2">
          <span className="font-mono text-[9px] text-[var(--lime)] sm:text-[10px]">
            00:13:28
          </span>
          <a
            href={siteConfig.links.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open Prashant's Instagram profile"
            className="inline-flex items-center gap-1.5 rounded-md border border-[#E1306C]/35 px-2 py-1 text-[#E1306C] transition hover:bg-[#E1306C] hover:text-white focus-visible:outline-2 focus-visible:outline-[var(--lime)]"
          >
            <InstagramGlyph />
            <span className="font-label hidden text-[8px] sm:inline">IG</span>
          </a>
        </div>
      </header>

      <div className="grid min-w-0 grid-cols-[2.75rem_minmax(0,1fr)] md:grid-cols-[3.25rem_minmax(0,1fr)_13rem]">
        <aside
          aria-hidden="true"
          className="flex flex-col items-center gap-2 border-r border-white/10 bg-[#14111B] py-3"
        >
          {[Play, Scissors, Clapperboard, AudioLines, Sparkles].map(
            (ToolIcon, index) => (
              <span
                key={index}
                className={`flex h-8 w-8 items-center justify-center rounded-lg ${
                  index === 1
                    ? "bg-[var(--ultra)]/25 text-[var(--lime)]"
                    : "text-white/40"
                }`}
              >
                <ToolIcon className="h-4 w-4" />
              </span>
            )
          )}
        </aside>

        <div className="min-w-0">
          <div className="relative flex h-[18rem] items-center justify-center overflow-hidden bg-[#09080D] sm:h-[22rem]">
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_55%,rgba(123,92,255,0.24),transparent_58%)]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 opacity-[0.08]"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(255,255,255,.25) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.25) 1px, transparent 1px)",
                backgroundSize: "28px 28px",
              }}
            />
            <span className="font-label absolute left-3 top-3 z-10 text-[8px] text-white/45">
              PROGRAM MONITOR
            </span>
            <span className="absolute right-3 top-3 z-10 rounded border border-white/10 bg-black/35 px-2 py-1 font-mono text-[8px] text-white/55">
              1080 × 1920
            </span>

            <motion.div
              animate={
                shouldReduceMotion
                  ? undefined
                  : { y: [0, -5, 0], scale: [1, 1.015, 1] }
              }
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="relative h-[80%] aspect-[3/4] max-w-[78%]"
            >
              <Image
                src="/images/prashant-reel-cutout.png"
                alt="Prashant Singh Mandal taking a mirror selfie"
                width={768}
                height={1024}
                className="h-full w-full object-contain drop-shadow-[0_0_28px_rgba(123,92,255,0.25)]"
              />
            </motion.div>

            <motion.a
              href={siteConfig.links.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open Prashant's Instagram profile"
              animate={
                shouldReduceMotion
                  ? undefined
                  : { y: [0, -9, 0], rotate: [0, 10, 0, -10, 0] }
              }
              transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
              className="absolute right-[12%] top-[42%] z-20 flex h-10 w-10 items-center justify-center rounded-xl border border-[#E1306C]/40 bg-[#17141F]/90 text-[#E1306C] shadow-[0_0_22px_rgba(225,48,108,0.2)] backdrop-blur-md hover:bg-[#E1306C] hover:text-white focus-visible:outline-2 focus-visible:outline-[var(--lime)]"
            >
              <InstagramGlyph />
            </motion.a>

            <div className="absolute inset-x-0 bottom-0 flex items-center gap-3 bg-gradient-to-t from-black/85 to-transparent px-3 pb-3 pt-8">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[var(--lime)] text-[#0B0A10]">
                <Play className="ml-0.5 h-3 w-3 fill-current" />
              </span>
              <span className="font-mono text-[9px] text-white/65">
                00:13:28
              </span>
              <div className="h-1 flex-1 overflow-hidden rounded-full bg-white/20">
                <motion.div
                  animate={shouldReduceMotion ? undefined : { width: ["28%", "64%"] }}
                  transition={{
                    duration: 4.5,
                    repeat: Infinity,
                    repeatType: "reverse",
                    ease: "easeInOut",
                  }}
                  className="h-full rounded-full bg-[var(--coral)]"
                />
              </div>
              <span className="font-mono text-[9px] text-white/45">00:45:00</span>
            </div>
          </div>

          <div className="border-t border-white/10 bg-[#121018] p-3 sm:p-4">
            <div className="mb-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Scissors className="h-3.5 w-3.5 text-[var(--lime)]" />
                <span className="font-label text-[9px] text-white/75">
                  TIMELINE
                </span>
              </div>
              <div className="flex items-center gap-2 font-mono text-[8px] text-white/35">
                <span>SNAP</span>
                <span className="rounded border border-white/10 px-1.5 py-0.5 text-white/60">
                  00:00:15
                </span>
              </div>
            </div>
            <div className="ml-8 grid grid-cols-5 border-b border-white/10 pb-1 font-mono text-[8px] text-white/35">
              <span>00:00</span>
              <span>00:03</span>
              <span>00:06</span>
              <span>00:09</span>
              <span className="text-right">00:12</span>
            </div>
            <div className="relative mt-2 space-y-1.5">
              <div className="grid grid-cols-[1.5rem_minmax(0,1fr)] items-center gap-2">
                <span className="font-mono text-[8px] text-white/35">V1</span>
                <div className="relative h-5 overflow-hidden rounded-sm bg-black/45">
                  <span className="absolute inset-y-[2px] left-[2%] w-[31%] rounded-[3px] bg-gradient-to-r from-[#7B5CFF]/90 to-[#B76BFF]/80" />
                  <span className="absolute left-[5%] top-1 text-[7px] font-semibold text-white/85">
                    A-ROLL
                  </span>
                  <span className="absolute inset-y-[2px] left-[35%] w-[27%] rounded-[3px] bg-gradient-to-r from-[#FF5C7A]/85 to-[#FF9F68]/75" />
                  <span className="absolute left-[38%] top-1 text-[7px] font-semibold text-white/85">
                    B-ROLL
                  </span>
                  <span className="absolute inset-y-[2px] left-[64%] w-[28%] rounded-[3px] bg-[var(--ultra)]/45" />
                </div>
              </div>

              <div className="grid grid-cols-[1.5rem_minmax(0,1fr)] items-center gap-2">
                <span className="font-mono text-[8px] text-white/35">T1</span>
                <div className="relative h-5 overflow-hidden rounded-sm bg-black/45">
                  <span className="absolute inset-y-[2px] left-[16%] w-[26%] rounded-[3px] bg-[var(--lime)]/65" />
                  <span className="absolute inset-y-[2px] left-[48%] w-[34%] rounded-[3px] bg-[var(--lime)]/35" />
                  <span className="absolute left-[19%] top-1 text-[7px] font-semibold text-[#0B0A10]">
                    SUBTITLES
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-[1.5rem_minmax(0,1fr)] items-center gap-2">
                <span className="font-mono text-[8px] text-white/35">A1</span>
                <div className="flex h-5 items-center gap-[2px] overflow-hidden rounded-sm bg-black/45 px-1">
                  {Array.from({ length: 42 }, (_, index) => (
                    <motion.span
                      key={index}
                      animate={
                        shouldReduceMotion
                          ? undefined
                          : { scaleY: [0.25, 0.9, 0.45, 1, 0.25] }
                      }
                      transition={{
                        duration: 0.8 + (index % 6) * 0.1,
                        delay: index * 0.025,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      className="h-3 flex-1 origin-center rounded-full bg-[var(--coral)]/80"
                    />
                  ))}
                </div>
              </div>

              <motion.span
                animate={
                  shouldReduceMotion ? undefined : { left: ["8%", "96%"] }
                }
                transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
                className="pointer-events-none absolute bottom-0 top-0 z-10 w-px bg-white shadow-[0_0_8px_2px_rgba(255,255,255,0.55)]"
              />
            </div>
          </div>
        </div>

        <aside className="hidden border-l border-white/10 bg-[#14111B] md:block">
          <div className="border-b border-white/10 px-4 py-3">
            <span className="font-label text-[9px] text-white/65">
              INSPECTOR
            </span>
          </div>
          <div className="space-y-5 p-4">
            <div>
              <div className="mb-3 flex items-center justify-between">
                <span className="font-label text-[8px] text-[var(--lime)]">
                  COLOR GRADE
                </span>
                <Sparkles className="h-3 w-3 text-[var(--coral)]" />
              </div>
              <div className="mb-3 flex gap-1.5">
                {["#C6FF3D", "#7B5CFF", "#FF5C7A", "#F4F1EA"].map((color) => (
                  <span
                    key={color}
                    className="h-5 flex-1 rounded border border-white/10"
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
              {[
                { label: "EXPOSURE", value: "+0.3", position: "58%" },
                { label: "CONTRAST", value: "+12", position: "68%" },
                { label: "SATURATION", value: "+8", position: "62%" },
              ].map((control) => (
                <div key={control.label} className="mb-3">
                  <div className="mb-1 flex justify-between font-mono text-[7px] text-white/45">
                    <span>{control.label}</span>
                    <span>{control.value}</span>
                  </div>
                  <div className="relative h-1 rounded-full bg-white/10">
                    <span
                      className="absolute top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-[var(--lime)] shadow-[0_0_8px_rgba(198,255,61,.55)]"
                      style={{ left: control.position }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-white/10 pt-4">
              <span className="font-label text-[8px] text-white/45">
                EFFECTS
              </span>
              <div className="mt-2 flex items-center justify-between rounded-md border border-white/10 bg-black/20 px-2.5 py-2">
                <span className="text-[9px] text-white/70">Soft glow</span>
                <span className="h-3.5 w-6 rounded-full bg-[var(--lime)]/80 p-0.5">
                  <span className="ml-auto block h-2.5 w-2.5 rounded-full bg-[#0B0A10]" />
                </span>
              </div>
              <div className="mt-2 flex items-center justify-between rounded-md border border-white/10 bg-black/20 px-2.5 py-2">
                <span className="text-[9px] text-white/70">Film grain</span>
                <span className="font-mono text-[8px] text-[var(--muted)]">
                  12%
                </span>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

export function VideoWorkSection({
  reelVideos,
  reelPosters,
}: VideoWorkSectionProps) {
  return (
    <section
      id="video-work"
      className="relative scroll-mt-24 px-4 py-24 sm:px-6 lg:px-8 lg:py-32"
    >
      <div className="relative mx-auto max-w-6xl">
        <div className="relative z-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow={videoWorkContent.eyebrow}
            headingPrefix={videoWorkContent.headingPrefix}
            headingAccent={videoWorkContent.headingAccent}
            subtitle={videoWorkContent.subtitle}
          />

          <div className="mb-12">
            <MagneticButton
              href={videoWorkContent.watchMoreUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-label inline-flex items-center gap-2 rounded-full border border-[var(--coral)]/60 bg-[var(--surface)]/85 px-5 py-3 text-[11px] text-[var(--fg-page)] transition hover:bg-[var(--coral)] hover:text-[#0B0A10]"
            >
              {videoWorkContent.watchMoreLabel}
              <ExternalLink className="h-3.5 w-3.5" />
            </MagneticButton>
          </div>
        </div>

        <ReelShowcase />

        <div className="relative z-10 mb-10 grid gap-4 sm:grid-cols-2">
          {[
            { title: "EDITING SKILLS", items: skillsContent.video },
            { title: "SOFTWARE", items: skillsContent.videoTools },
          ].map((group) => (
            <div
              key={group.title}
              className="rounded-2xl border border-[var(--border-glass)] bg-[var(--surface)]/65 p-4 sm:p-5"
            >
              <h3 className="font-label mb-3 text-[10px] text-[var(--muted)]">
                {group.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <span
                    key={skill.name}
                    title={skill.tag}
                    className="font-label rounded-full border border-[var(--coral)]/35 bg-[var(--surface)]/75 px-3 py-1.5 text-[9px] text-[var(--fg-page)]"
                  >
                    {skill.name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="relative z-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {videoWorkContent.reels.map((reel, idx) => {
            const videoSrc = reelVideos[reel.id];
            return videoSrc ? (
              <ReelCard
                key={reel.id}
                reel={reel}
                index={idx}
                videoSrc={videoSrc}
                posterSrc={reelPosters[reel.id]}
              />
            ) : (
              <ReelLinkCard key={reel.id} reel={reel} index={idx} />
            );
          })}
        </div>
      </div>
    </section>
  );
}
