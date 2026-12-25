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
  const bioRef = useRef<HTMLDivElement>(null);

  const handleCategoryChange = useCallback((index: number) => {
    setActiveCategory((prev) => (prev !== index ? index : prev));
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    const titleLeft = titleLeftRef.current;
    const titleRight = titleRightRef.current;
    const hud = hudRef.current;
    const wrapper = orbitWrapperRef.current;
    const bio = bioRef.current;
    if (!section || !titleLeft || !titleRight || !hud || !wrapper || !bio) return;

    const ctx = gsap.context(() => {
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

      // Bio entrance & exit (matches previous MinimalChrome bottom-right behavior)
      gsap.fromTo(
        bio,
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

      gsap.to(bio, {
        x: 64,
        opacity: 0,
        immediateRender: false,
        ease: "power3.inOut",
        scrollTrigger: {
          trigger: section,
          start: "bottom 85%",
          end: "bottom 20%",
          scrub: 0.8,
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="relative flex h-screen min-h-screen w-full flex-col justify-between overflow-hidden px-6 pt-20 pb-10 md:px-10 md:pt-24 lg:items-center lg:justify-center lg:gap-6 lg:px-16 lg:py-10"
    >
      {/* Desktop view*/}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 hidden items-center justify-between overflow-hidden select-none lg:flex lg:px-36"
      >
        <div
          ref={titleLeftRef}
          className="text-left text-[10.5vw] font-semibold leading-[0.82] tracking-[-0.06em] text-primary/25 will-change-[transform,opacity]"
        >
          BUILT
        </div>
        <div
          ref={titleRightRef}
          className="text-right text-[10.5vw] font-semibold leading-[0.82] tracking-[-0.06em] text-primary/25 will-change-[transform,opacity]"
        >
          WITH
        </div>
      </div>

      {/* Mobile & Tablet view*/}
      <div
        aria-hidden="true"
        className="relative pt-12 z-10 flex w-full flex-col items-start select-none lg:hidden"
      >
        <span className="text-[14vw] font-semibold leading-[0.85] tracking-[-0.05em] text-primary/25 md:text-[12vw]">
          BUILT
        </span>
        <span className="pl-10 text-[14vw] font-semibold leading-[0.85] tracking-[-0.05em] text-primary/25 sm:pl-14 md:pl-20 md:text-[12vw]">
          WITH
        </span>
      </div>

      <div className="relative z-10 flex w-full flex-1 flex-col items-center justify-center gap-4 lg:flex-none lg:gap-6">
        <div
          ref={hudRef}
          className="relative z-20 -mb-8 flex w-full items-center justify-center font-mono text-xs uppercase text-muted/70 will-change-[transform,opacity] sm:-mb-6 md:-mb-4 lg:mb-0 lg:text-sm"
        >
          <span className="text-center">
            Hold Icon to interact and drag the sphere!
          </span>
        </div>

        <div className="w-full max-w-75 sm:max-w-sm md:max-w-lg lg:max-w-6xl">
          <div ref={orbitWrapperRef} className="will-change-[transform,opacity]">
            <SphereOrbit
              activeCategory={activeCategory}
              onCategoryChange={handleCategoryChange}
            />
          </div>
        </div>
      </div>
      <div className="h-6 lg:hidden" aria-hidden="true" />

      {/* Bottom Right Bio */}
      <div
        ref={bioRef}
        className="pointer-events-none absolute bottom-0 right-6 z-20 max-w-3/4 md:max-w-1/2 text-right text-md font-medium text-white/80 will-change-[transform,opacity] md:bottom-10 md:max-w-xl md:text-xl lg:bottom-12 lg:right-12"
      >
        Crafting responsive web applications, robust interfaces, and reliable digital tools with modern web stacks.
      </div>
    </section>
  );


}
