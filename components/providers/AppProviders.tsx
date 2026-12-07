"use client";

import React from "react";
import { MotionConfig } from "framer-motion";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { LenisProvider } from "@/components/providers/LenisProvider";
import { CosmicBackdrop } from "@/components/background/CosmicBackdrop";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { Loader } from "@/components/layout/Loader";

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <LenisProvider>
          <CosmicBackdrop />
          <CustomCursor />
          <Loader />
          {children}
        </LenisProvider>
      </ThemeProvider>
    </MotionConfig>
  );
}
