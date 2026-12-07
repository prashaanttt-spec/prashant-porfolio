"use client";

import React, { useEffect, useState, useSyncExternalStore } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

const emptySubscribe = () => () => {};

function useCursorEnabled() {
  return useSyncExternalStore(
    emptySubscribe,
    () =>
      window.matchMedia("(pointer: fine)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false
  );
}

export function CustomCursor() {
  const enabled = useCursorEnabled();
  const [mode, setMode] = useState<"default" | "interactive" | "play">("default");
  const [visible, setVisible] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const smoothX = useSpring(cursorX, { stiffness: 420, damping: 30, mass: 0.4 });
  const smoothY = useSpring(cursorY, { stiffness: 420, damping: 30, mass: 0.4 });

  useEffect(() => {
    if (!enabled) return;

    const onMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      if (target?.closest('[data-cursor="play"]')) {
        setMode("play");
        return;
      }
      if (target?.closest("a, button, input, textarea, [data-cursor-hover]")) {
        setMode("interactive");
        return;
      }
      setMode("default");
    };

    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", onEnter);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseenter", onEnter);
    };
  }, [enabled, cursorX, cursorY]);

  if (!enabled || !visible) return null;

  const isPlay = mode === "play";
  const isInteractive = mode === "interactive";

  return (
    <>
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[85] flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full"
        style={{
          x: smoothX,
          y: smoothY,
        }}
        animate={{
          width: isPlay ? 66 : isInteractive ? 42 : 30,
          height: isPlay ? 66 : isInteractive ? 42 : 30,
          backgroundColor: isPlay
            ? "rgba(255, 92, 122, 0.92)"
            : isInteractive
              ? "rgba(198, 255, 61, 0.14)"
              : "rgba(198, 255, 61, 0.06)",
          borderWidth: isPlay ? 0 : 1.5,
          borderStyle: "solid",
          borderColor: isInteractive
            ? "rgba(198, 255, 61, 0.9)"
            : "rgba(123, 92, 255, 0.65)",
          boxShadow: isPlay
            ? "0 0 28px rgba(255, 92, 122, 0.55)"
            : isInteractive
              ? "0 0 24px rgba(198, 255, 61, 0.35)"
              : "0 0 16px rgba(123, 92, 255, 0.28)",
        }}
        transition={{ duration: 0.18, ease: "easeOut" }}
      >
        {isPlay ? (
          <span className="font-mono-label text-[11px] font-bold tracking-[0.16em] text-[#0B0A10]">
            PLAY
          </span>
        ) : null}
      </motion.div>

      {!isPlay ? (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none fixed left-0 top-0 z-[86] h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--lime)]"
          style={{
            x: cursorX,
            y: cursorY,
          }}
        />
      ) : null}
    </>
  );
}
