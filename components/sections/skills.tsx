"use client";

import { useState, useCallback, useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SphereOrbit from "@/components/ui/orbit-3d";

gsap.registerPlugin(ScrollTrigger);

export default function SkillSection() {
  const [activeCategory, setActiveCategory] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const titleLeftRef = useRef<HTMLDivElement>(null);
  const titleRightRef = useRef<HTMLDivElement>(null);
  const hudRef = useRef<HTMLDivElement>(null);
  const orbitWrapperRef = useRef<HTMLDivElement>(null);

  const handleCategoryChange = useCallback((index: number) => {
    setActiveCategory((prev) => (prev !== index ? index : prev));
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    const titleLeft = titleLeftRef.current;
    const titleRight = titleRightRef.current;
    const hud = hudRef.current;
    const wrapper = orbitWrapperRef.current;
    if (!section || !titleLeft || !titleRight || !hud || !wrapper) return;

    const ctx = gsap.context(() => {
      // Cross-fade sphere in as particles finish forming icon silhouettes
      gsap.fromTo(
        wrapper,
        { scale: 1, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          ease: "power1.inOut",
          scrollTrigger: {
            trigger: section,
            start: "top 13%",
            end: "top 8%",
            scrub: 1,
          },
        }
      );

      // Editorial split typography: meluncur dari dua arah berlawanan saat scroll masuk
      gsap.fromTo(
        titleLeft,
        { xPercent: -12, opacity: 0 },
        {
          xPercent: 0,
          opacity: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: section,
            start: "top 75%",
            end: "top 25%",
            scrub: 1,
          },
        }
      );

      gsap.fromTo(
        titleRight,
        { xPercent: 12, opacity: 0 },
        {
          xPercent: 0,
          opacity: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: section,
            start: "top 75%",
            end: "top 25%",
            scrub: 1,
          },
        }
      );

      gsap.fromTo(
        hud,
        { opacity: 0, y: 12 },
        {
          opacity: 1,
          y: 0,
          ease: "power2.out",
          scrollTrigger: {
            trigger: section,
            start: "top 55%",
            end: "top 25%",
            scrub: 1,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="relative flex min-h-dvh w-full flex-col items-center justify-center gap-4 overflow-hidden px-5 py-8 md:gap-6 md:px-10 md:py-10 lg:px-16"
    >
      <div
        ref={hudRef}
        className="relative z-20 flex w-full items-center justify-center font-mono text-xs uppercase text-muted/70 will-change-[transform,opacity] md:text-sm"
      >
        <div className="flex items-center gap-2">
          <span className="inline">Hold Icon to interact and drag the sphere!</span>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 flex flex-col items-center justify-between overflow-hidden select-none px-4 py-20 md:py-24 lg:flex-row lg:items-center lg:px-36 lg:py-0"
      >
        <div
          ref={titleLeftRef}
          className="whitespace-nowrap text-center text-105 font-semibold leading-[0.9] tracking-[-0.05em] text-text/[0.08] will-change-[transform,opacity] md:text-[9.5vw] lg:whitespace-normal lg:text-left lg:text-[10.5vw] lg:leading-[0.82] lg:tracking-[-0.06em] lg:text-border/60"
        >
          <span className="lg:inline">BUILT</span>
        </div>

        <div
          ref={titleRightRef}
          className="whitespace-nowrap text-center text-[12.5vw] font-semibold leading-[0.9] tracking-[-0.05em] text-text/[0.08] will-change-[transform,opacity] md:text-[9.5vw] lg:whitespace-normal lg:text-right lg:text-[10.5vw] lg:leading-[0.82] lg:tracking-[-0.06em] lg:text-border/60"
        >
          <span className="lg:inline">WITH</span>
        </div>
      </div>


      <div className="relative z-10 flex w-full items-center justify-center">
        <div className="max-w-[310px] flex-1 sm:max-w-sm md:max-w-lg lg:max-w-6xl">
          <div ref={orbitWrapperRef} className="will-change-[transform,opacity]">
            <SphereOrbit
              activeCategory={activeCategory}
              onCategoryChange={handleCategoryChange}
            />
          </div>
        </div>
      </div>
    </section>
  );

}
