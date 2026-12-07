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
import { SectionHeading } from "@/components/ui/SectionHeading";
import { codingContent } from "@/data/content";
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
        <VideoWorkSection
          reelVideos={assets.reelVideos}
          reelPosters={assets.reelPosters}
        />
        <section id="coding" className="scroll-mt-24">
          <div className="mx-auto max-w-6xl px-4 pt-24 sm:px-6 lg:px-8 lg:pt-32">
            <SectionHeading
              eyebrow={codingContent.eyebrow}
              headingPrefix={codingContent.headingPrefix}
              headingAccent={codingContent.headingAccent}
              subtitle={codingContent.subtitle}
            />
          </div>
          <SkillsSection />
          <ProjectsSection />
        </section>
        <AboutSection aboutImage={assets.aboutImage} />
        <CertificationsSection />
        <MissionLogSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
