"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

interface AstronautLogoProps {
  size?: number;
  className?: string;
  floating?: boolean;
}

export function AstronautLogo({
  size = 44,
  className = "",
  floating = false,
}: AstronautLogoProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.08, rotate: -3 }}
      animate={floating ? { y: [0, -8, 0] } : undefined}
      transition={
        floating
          ? { duration: 2.6, repeat: Infinity, ease: "easeInOut" }
          : { duration: 0.25, ease: "easeOut" }
      }
      style={{ width: size, height: size }}
      className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-[var(--lime)]/65 bg-[var(--surface)] shadow-[0_0_20px_rgba(198,255,61,0.22)] select-none ${className}`}
    >
      <Image
        src="/images/logo.jpg"
        alt="Prashant Singh Mandal logo"
        fill
        sizes={`${size}px`}
        className="object-cover"
      />
    </motion.div>
  );
}
