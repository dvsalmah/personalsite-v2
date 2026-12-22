import { getProjects } from "@/sanity/lib/queries";
import { ProjectGrid } from "@/components/sections/projects/project-grid";

export default async function ProjectSection({
  sectionClassName,
  containerClassName,
}: {
  sectionClassName?: string;
  containerClassName?: string;
}) {
  const projects = await getProjects();

  return (
    <ProjectGrid
      projects={projects}
      sectionClassName={sectionClassName}
      containerClassName={containerClassName}
    />
  );
}
