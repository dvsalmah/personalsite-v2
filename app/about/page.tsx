import AboutTimeline from "@/components/about/about-timeline";
import { getExperiences } from "@/sanity/lib/queries";
export const dynamic = "force-dynamic";

export const metadata = {
  title: "About — Dealova Nabila",
  description: "Experience timeline and background of Dealova Nabila.",
};

export default async function AboutPage() {
  const experiences = await getExperiences();
  return <AboutTimeline experiences={experiences} />;
}

