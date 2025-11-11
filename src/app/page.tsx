import { Header } from '@/components/layout/header';
import { HeroSection } from '@/components/sections/hero-section';
import { ProjectsSection } from '@/components/sections/projects-section';
import { AboutSection } from '@/components/sections/about-section';
import { ContactSection } from '@/components/sections/contact-section';

export default function Home() {
  return (
    <div className="flex h-svh flex-col">
      <Header />
      <main className="flex-1 overflow-y-auto">
        <div className="container mx-auto max-w-5xl space-y-24 px-4 py-12 md:space-y-32 md:py-20">
          <HeroSection />
          <ProjectsSection />
          <AboutSection />
          <ContactSection />
        </div>
      </main>
    </div>
  );
}
