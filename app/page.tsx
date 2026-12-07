import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { VideoWorkSection } from "@/components/sections/VideoWorkSection";
import { CertificationsSection } from "@/components/sections/CertificationsSection";
import { MissionLogSection } from "@/components/sections/MissionLogSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { resolvePortfolioAssets } from "@/lib/assets";

export default function HomePage() {
  const assets = resolvePortfolioAssets();

  return (
    <div className="relative flex min-h-screen flex-col">
      <Navbar />
      <main id="main-content" className="flex-1">
        <HeroSection
          heroImage={assets.heroImage}
          heroIsPlaceholder={assets.heroIsPlaceholder}
        />
        <AboutSection aboutImage={assets.aboutImage} />
        <SkillsSection />
        <ProjectsSection />
        <VideoWorkSection
          reelVideos={assets.reelVideos}
          reelPosters={assets.reelPosters}
        />
        <CertificationsSection />
        <MissionLogSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
