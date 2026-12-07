import fs from "fs";
import path from "path";

export interface ResolvedPortfolioAssets {
  heroImage: string;
  heroIsPlaceholder: boolean;
  aboutImage: string | null;
  reelVideos: Record<string, string | null>;
  reelPosters: Record<string, string | null>;
}

function publicFileExists(relPath: string): boolean {
  try {
    const clean = relPath.replace(/^\/+/, "");
    return fs.existsSync(path.join(process.cwd(), "public", clean));
  } catch {
    return false;
  }
}

export function resolvePortfolioAssets(): ResolvedPortfolioAssets {
  const hasRealHero = publicFileExists("images/prashant-hero.png");
  const hasAbout = publicFileExists("images/prashant-about.jpg");

  const reelVideos: Record<string, string | null> = {
    "reel-1": publicFileExists("reels/reel-1.mp4") ? "/reels/reel-1.mp4" : null,
    "reel-2": publicFileExists("reels/reel-2.mp4") ? "/reels/reel-2.mp4" : null,
    "reel-3": publicFileExists("reels/reel-3.mp4") ? "/reels/reel-3.mp4" : null,
    "reel-4": publicFileExists("reels/reel-4.mp4") ? "/reels/reel-4.mp4" : null,
  };

  const reelPosters: Record<string, string | null> = {
    "reel-1": publicFileExists("reels/1.jpg") ? "/reels/1.jpg" : null,
    "reel-2": publicFileExists("reels/2.jpg") ? "/reels/2.jpg" : null,
    "reel-3": publicFileExists("reels/3.jpg") ? "/reels/3.jpg" : null,
    "reel-4": publicFileExists("reels/4.jpg") ? "/reels/4.jpg" : null,
  };

  return {
    heroImage: hasRealHero
      ? "/images/prashant-hero.png"
      : "/images/prashant-hero-placeholder.svg",
    heroIsPlaceholder: !hasRealHero,
    aboutImage: hasAbout ? "/images/prashant-about.jpg" : null,
    reelVideos,
    reelPosters,
  };
}
