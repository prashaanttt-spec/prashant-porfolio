"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ExternalLink, Pause, Play, Volume2, VolumeX } from "lucide-react";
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
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    const el = containerRef.current;
    const vid = videoRef.current;
    if (!el || !vid || !videoSrc) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            vid
              .play()
              .then(() => setPlaying(true))
              .catch(() => setPlaying(false));
          } else {
            vid.pause();
            setPlaying(false);
          }
        }
      },
      { threshold: 0.45 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [videoSrc]);

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    const vid = videoRef.current;
    if (!vid) return;
    const nextMuted = !muted;
    vid.muted = nextMuted;
    setMuted(nextMuted);
    if (!nextMuted && vid.paused) {
      vid
        .play()
        .then(() => setPlaying(true))
        .catch(() => {});
    }
  };

  const togglePlay = (e: React.MouseEvent) => {
    e.stopPropagation();
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid
        .play()
        .then(() => setPlaying(true))
        .catch(() => {});
    } else {
      vid.pause();
      setPlaying(false);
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
          className="relative aspect-[9/16] w-full cursor-pointer overflow-hidden rounded-xl border border-[var(--border-glass)] bg-[#0B0A10]"
        >
          {videoSrc ? (
            <>
              <video
                ref={videoRef}
                src={videoSrc}
                poster={posterSrc ?? undefined}
                muted={muted}
                loop
                playsInline
                preload="metadata"
                className="h-full w-full object-cover"
              />
              {/* Compact play/pause & mute controls */}
              <div className="absolute inset-x-2.5 bottom-2.5 flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label={playing ? "Pause reel" : "Play reel"}
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-[#F4F1EA]/25 bg-[#0B0A10]/80 text-[#F4F1EA] backdrop-blur-md transition hover:border-[#C6FF3D] hover:text-[#C6FF3D]"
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
                  className="flex h-8 items-center gap-1.5 rounded-full border border-[#F4F1EA]/25 bg-[#0B0A10]/80 px-3 text-[11px] font-semibold text-[#F4F1EA] backdrop-blur-md transition hover:border-[#C6FF3D] hover:text-[#C6FF3D]"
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
                <span className="text-[#C6FF3D]">MP4</span>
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
                Add /public{reel.videoPath}
              </p>
            </div>
          )}
        </div>

        <div className="mt-3.5 px-1">
          <h3 className="font-display text-base font-bold text-[var(--fg-page)]">
            {reel.title}
          </h3>
          <a
            href={reel.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-[var(--coral)] hover:underline"
          >
            View on Instagram
            <ExternalLink className="h-3 w-3" />
          </a>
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
