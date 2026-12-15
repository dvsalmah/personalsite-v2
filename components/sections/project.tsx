import { getProjects } from "@/sanity/lib/queries";
import { ProjectGrid } from "@/components/sections/project-grid";

// Server Component — fetch dari Sanity, lalu pass ke Client Grid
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
