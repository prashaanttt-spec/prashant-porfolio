"use client";

import React, { useEffect, useRef } from "react";
import { useTheme } from "@/components/providers/ThemeProvider";

interface Star {
  x: number;
  y: number;
  r: number;
  alpha: number;
  speed: number;
  phase: number;
}

export function CosmicBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { theme } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let animId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let stars: Star[] = [];

    const createStars = () => {
      const isMobile = width < 768;
      const count = isMobile ? 36 : 82;
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.35 + 0.35,
        alpha: Math.random() * 0.55 + 0.16,
        speed: Math.random() * 0.1 + 0.025,
        phase: Math.random() * Math.PI * 2,
      }));
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      createStars();
    };

    resize();
    window.addEventListener("resize", resize);

    const draw = (time: number) => {
      ctx.clearRect(0, 0, width, height);
      const isLight = theme === "light";

      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        if (!prefersReducedMotion) {
          s.y -= s.speed;
          if (s.y < -4) {
            s.y = height + 4;
            s.x = Math.random() * width;
          }
        }
        const twinkle = prefersReducedMotion
          ? 1
          : 0.6 + 0.4 * Math.sin(time * 0.0012 + s.phase);
        const opacity = s.alpha * twinkle * (isLight ? 0.25 : 0.78);

        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = isLight
          ? `rgba(11, 10, 16, ${opacity.toFixed(3)})`
          : i % 9 === 0
            ? `rgba(198, 255, 61, ${opacity.toFixed(3)})`
            : i % 7 === 0
              ? `rgba(123, 92, 255, ${opacity.toFixed(3)})`
              : `rgba(244, 241, 234, ${opacity.toFixed(3)})`;
        ctx.fill();
      }

      if (!prefersReducedMotion) {
        animId = window.requestAnimationFrame(draw);
      }
    };

    if (prefersReducedMotion) {
      draw(0);
    } else {
      animId = window.requestAnimationFrame(draw);
    }

    return () => {
      window.removeEventListener("resize", resize);
      if (animId) window.cancelAnimationFrame(animId);
    };
  }, [theme]);

  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      >
        <div
          className="absolute -left-[12%] -top-[18%] h-[52vw] max-h-[620px] w-[52vw] max-w-[620px] rounded-full blur-[130px]"
          style={{ background: "rgba(123, 92, 255, 0.14)" }}
        />
        <div
          className="absolute -right-[10%] top-[24%] h-[44vw] max-h-[540px] w-[44vw] max-w-[540px] rounded-full blur-[135px]"
          style={{ background: "rgba(198, 255, 61, 0.08)" }}
        />
        <div
          className="absolute bottom-[-16%] left-[28%] h-[42vw] max-h-[480px] w-[42vw] max-w-[480px] rounded-full blur-[140px]"
          style={{ background: "rgba(255, 92, 122, 0.08)" }}
        />
        <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
      </div>
      {/* Subtle page-wide film grain */}
      <div
        aria-hidden="true"
        className="film-grain-overlay pointer-events-none fixed inset-0 z-[60] opacity-70"
      />
    </>
  );
}
