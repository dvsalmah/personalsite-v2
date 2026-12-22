import MinimalChrome from "@/components/layout/minimal-chrome";
import HeroSection from "@/components/sections/hero";
import SkillSection from "@/components/sections/skills";
import ProjectSection from "@/components/sections/projects";
import ContactSection from "@/components/sections/contact";
import StarField from "@/components/ui/star-field";
import { HorizontalSkillsProjects } from "@/components/layout/horizontal-skills";
import { TransitionController } from "@/components/transition-controller";

export const dynamic = "force-dynamic";

const SECTION_SPACING = "py-20 md:py-28";
const CONTAINER_WIDTH = "max-w-full mx-auto px-10 md:px-16 lg:px-80";

export default async function HomePage() {
  return (
    <div className="relative min-h-screen w-full">
      <StarField />
      <MinimalChrome />
      <TransitionController />

      <main className="relative z-10">
        <HeroSection
          sectionClassName={SECTION_SPACING}
          containerClassName={CONTAINER_WIDTH}
        />
        <HorizontalSkillsProjects
          skills={<SkillSection />}
          projects={
            <ProjectSection
              sectionClassName={SECTION_SPACING}
              containerClassName={CONTAINER_WIDTH}
            />
          }
        />
        <ContactSection
          sectionClassName={SECTION_SPACING}
          containerClassName={CONTAINER_WIDTH}
        />
      </main>

    </div>
  );
}
