import SideNav from "@/components/layout/side-nav";
import Footer from "@/components/layout/footer";
import HeroSection from "@/components/sections/hero";
import SkillSection from "@/components/sections/skills";
import ExperienceSection from "@/components/sections/experience";
import ProjectSection from "@/components/sections/project";
import ContactSection from "@/components/sections/contact";
import StarField from "@/components/ui/star-field";

const SECTION_SPACING = "py-20 md:py-28";
const CONTAINER_WIDTH = "max-w-full mx-auto px-10 md:px-16 lg:px-80";

export default function HomePage() {
  return (
    <div className="relative min-h-screen w-full bg-background">
      <StarField />
      <SideNav />

      <main className="relative z-10">
        <HeroSection
          sectionClassName={SECTION_SPACING}
          containerClassName={CONTAINER_WIDTH}
        />
        <SkillSection />
        <ExperienceSection
          sectionClassName={SECTION_SPACING}
          containerClassName={CONTAINER_WIDTH}
        />
        <ProjectSection
          sectionClassName={SECTION_SPACING}
          containerClassName={CONTAINER_WIDTH}
        />
        <ContactSection
          sectionClassName={SECTION_SPACING}
          containerClassName={CONTAINER_WIDTH}
        />
      </main>

      <Footer />
    </div>
  );
}
