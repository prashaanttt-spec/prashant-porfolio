"use client";

import React, { useEffect, useState, useSyncExternalStore } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AstronautLogo } from "@/components/brand/AstronautLogo";

const emptySubscribe = () => () => {};

function usePrefersReducedMotion() {
  return useSyncExternalStore(
    emptySubscribe,
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false
  );
}

export function Loader() {
  const reducedMotion = usePrefersReducedMotion();
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(
      () => setDismissed(true),
      reducedMotion ? 0 : 850
    );
    return () => window.clearTimeout(timer);
  }, [reducedMotion]);

  const visible = !reducedMotion && !dismissed;

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          key="editorial-loader"
          aria-hidden="true"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: "easeInOut" } }}
          className="fixed inset-0 z-[90] flex flex-col items-center justify-center bg-[#0B0A10]"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="flex flex-col items-center gap-6"
          >
            <div className="relative flex items-center justify-center">
              <div className="absolute -inset-4 rounded-full bg-gradient-to-tr from-[#C6FF3D]/25 via-[#7B5CFF]/30 to-[#FF5C7A]/20 blur-2xl" />
              <AstronautLogo size={108} floating />
            </div>

            <div className="h-1 w-48 overflow-hidden rounded-full bg-[#1E1B2A]">
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: "0%" }}
                transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full rounded-full bg-gradient-to-r from-[#C6FF3D] via-[#7B5CFF] to-[#FF5C7A]"
              />
            </div>

            <p className="font-mono-label text-[11px] text-[#9A97A8]">
              Preparing Launch Sequence
            </p>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
