import { Hero } from "@/components/home/hero";
import { About } from "@/components/home/about";
import { Experience } from "@/components/home/experience";
import { ProjectsPreview } from "@/components/home/projects-preview";
import { Skills } from "@/components/home/skills";
import { ResearchSection } from "@/components/home/research-section";
import { AchievementsAndCertifications } from "@/components/home/achievements-certifications";
import { ContactCTA } from "@/components/home/contact-cta";

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Experience />
      <ProjectsPreview />
      <Skills />
      <ResearchSection />
      <AchievementsAndCertifications />
      <ContactCTA />
    </>
  );
}
