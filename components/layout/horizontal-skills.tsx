"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { HorizontalSkillsProjectsProps } from "@/types/components";

gsap.registerPlugin(ScrollTrigger);

const clamp = (v: number) => Math.min(1, Math.max(0, v));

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
      const readSection = () =>
        document.querySelector<HTMLElement>("[data-project-count]");

      const horizontalDist = () => window.innerWidth * 1.15;
      const carouselDist = () => {
        const el = readSection();
        const count = Number(el?.dataset.projectCount ?? 1);
        const step = Number(el?.dataset.projectStep ?? 1.6);
        return window.innerHeight * step * Math.max(0, count - 1);
      };
      const holdDist = () =>
        window.innerHeight * Number(readSection()?.dataset.projectHold ?? 0.8);
      const dissolveDist = () =>
        window.innerHeight * Number(readSection()?.dataset.projectTransition ?? 1.6);

      let lastSection = "";

      ScrollTrigger.create({
        trigger: wrapper,
        start: "top top",
        end: () =>
          `+=${horizontalDist() + carouselDist() + holdDist() + dissolveDist()}`,
        pin: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const offset = self.scroll() - self.start;
          const hDist = horizontalDist();
          const cDist = carouselDist();
          const hold = holdDist();
          const dDist = dissolveDist();

          const hp = clamp(offset / hDist);
          const cp = cDist > 0 ? clamp((offset - hDist) / cDist) : 1;
          const dissolve = clamp((offset - hDist - cDist - hold) / dDist);

          gsap.to(track, {
            xPercent: -50 * hp,
            duration: 0.35,
            ease: "power2.out",
            overwrite: true,
          });

          if (chromeBottom.length > 0) {
            gsap.to(chromeBottom, {
              x: -window.innerWidth * 0.55 * hp,
              opacity: 1 - hp,
              duration: 0.35,
              overwrite: true,
            });
          }

          const section = hp >= 0.5 ? "projects" : "skills";
          if (section !== lastSection) {
            lastSection = section;
            window.dispatchEvent(new CustomEvent("section-change", { detail: section }));
          }

          window.dispatchEvent(new CustomEvent("carousel-progress", { detail: cp }));
          window.dispatchEvent(new CustomEvent("dissolve-progress", { detail: dissolve }));
        },
      });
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
        <div className="w-full lg:w-screen lg:shrink-0">{skills}</div>
        <div className="w-full lg:w-screen lg:shrink-0">{projects}</div>
      </div>
    </div>
  );
}