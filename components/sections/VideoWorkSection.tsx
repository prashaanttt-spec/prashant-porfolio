"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  ExternalLink,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  Volume2,
  VolumeX,
} from "lucide-react";
import { videoWorkContent, type ReelItem } from "@/data/content";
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
  videoSrc: string | null;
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
    if (!el || !video || !videoSrc) return;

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
          onClick={videoSrc ? toggleMute : undefined}
          className={`relative aspect-[9/16] w-full overflow-hidden rounded-xl border border-[var(--border-glass)] bg-[#0B0A10] ${
            videoSrc ? "cursor-pointer" : "cursor-default"
          }`}
        >
          {videoSrc ? (
            <>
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
            </>
          ) : (
            /* Missing MP4 fallback card with "Open on Instagram" button */
            <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#15131D] via-[#1E1B2A] to-[#0B0A10] p-4">
              <div
                aria-hidden="true"
                className="absolute -right-8 -top-8 h-36 w-36 rounded-full bg-[#7B5CFF]/30 blur-2xl"
              />
              <div
                aria-hidden="true"
                className="absolute -bottom-8 -left-8 h-36 w-36 rounded-full bg-[#C6FF3D]/20 blur-2xl"
              />
              <div
                aria-hidden="true"
                className="film-grain-overlay absolute inset-0 opacity-90"
              />

              <div className="relative z-10 flex items-center justify-between text-[11px] font-semibold text-[#9A97A8]">
                <span>REEL {reel.reelNumber}</span>
                <span className="text-[#C6FF3D]">ON INSTAGRAM</span>
              </div>

              <div className="relative z-10 my-auto flex flex-col items-center gap-3 text-center">
                <span className="font-display text-outline-lime text-5xl font-extrabold leading-none">
                  {reel.reelNumber}
                </span>
                <a
                  href={reel.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-label inline-flex items-center gap-1.5 rounded-full bg-[#FF5C7A] px-4 py-2 text-[11px] text-[#0B0A10] shadow-[0_0_24px_rgba(255,92,122,0.45)] transition hover:scale-105"
                >
                  Open on Instagram
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>

              <p className="relative z-10 text-center text-[11px] text-[#9A97A8]">
                Original video file isn&apos;t hosted here yet.
              </p>
            </div>
          )}
        </div>

        <div className="mt-3.5 px-1">
          <h3 className="font-display text-base font-bold text-[var(--fg-page)]">
            {reel.title}
          </h3>
          {!videoSrc ? (
            <a
              href={reel.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-[var(--coral)] hover:underline"
            >
              View on Instagram
              <ExternalLink className="h-3 w-3" />
            </a>
          ) : null}
        </div>
      </GlassCard>
    </motion.div>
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

        <div className="relative z-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {videoWorkContent.reels.map((reel, idx) => (
            <ReelCard
              key={reel.id}
              reel={reel}
              index={idx}
              videoSrc={reelVideos[reel.id]}
              posterSrc={reelPosters[reel.id]}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
