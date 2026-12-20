"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface HorizontalSkillsProjectsProps {
  skills: React.ReactNode;
  projects: React.ReactNode;
}

export function HorizontalSkillsProjects({
  skills,
  projects,
}: HorizontalSkillsProjectsProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const track = trackRef.current;
    if (!wrapper || !track) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      const chromeBottom = document.querySelectorAll("[data-chrome-bottom]");

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: wrapper,
          start: "top top",
          end: () => `+=${window.innerWidth * 1.15}`,
          pin: true,
          scrub: 0.6,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (!self.isActive) return;
            const section = self.progress >= 0.5 ? "projects" : "skills";
            window.dispatchEvent(
              new CustomEvent("section-change", { detail: section })
            );
          },
        },
      });

      tl.to(track, { xPercent: -50, ease: "none" }, 0);

      if (chromeBottom.length > 0) {
        tl.to(
          chromeBottom,
          {
            x: () => -window.innerWidth * 0.55,
            opacity: 0,
            ease: "none",
          },
          0
        );
      }
    });


    return () => mm.revert();
  }, []);

  return (
    <div
      ref={wrapperRef}
      data-horizontal-wrapper
      className="relative w-full overflow-hidden"
    >
      <div
        ref={trackRef}
        className="flex flex-col lg:w-[200vw] lg:flex-row lg:will-change-transform"
      >
        {/* Panel 1: Skills */}
        <div className="w-full lg:w-screen lg:shrink-0">{skills}</div>

        {/* Panel 2: Projects */}
        <div className="w-full lg:w-screen lg:shrink-0">{projects}</div>
      </div>
    </div>
  );
}
