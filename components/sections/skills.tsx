"use client";

import { useState, useCallback, useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SectionHeader } from "@/components/ui/sectionHeader";
import SphereOrbit from "@/components/ui/orbit-3d";

gsap.registerPlugin(ScrollTrigger);

const START_SCALE = 1;

export default function SkillSection() {
  const [activeCategory, setActiveCategory] = useState(0);
  const orbitWrapperRef = useRef<HTMLDivElement>(null);

  const handleCategoryChange = useCallback((index: number) => {
    setActiveCategory((prev) => (prev !== index ? index : prev));
  }, []);

  useEffect(() => {
    const wrapper = orbitWrapperRef.current;
    if (!wrapper) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        wrapper,
        {
          scale: START_SCALE,
          opacity: 0,
        },
        {
          scale: 1,
          opacity: 1,
          ease: "power1.inOut",
          scrollTrigger: {
            trigger: "#skills",
            start: "top 13%",
            end: "top 8%",
            scrub: 1,
          },
        }
      );
    });

    return () => ctx.revert();
  }, []);

  return (
    <section id="skills" className="relative min-h-screen">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
      />

      <div className="relative z-10 flex flex-col items-center justify-start pt-24 md:pt-36">
        <div className="w-full max-w-full px-6 md:px-16 lg:px-80">
          <SectionHeader title="Skills & Technologies" />
        </div>

        <div className="-mt-32 md:-mt-16 lg:-mt-8 flex w-full items-center justify-center pb-12">
          <div className="max-w-sm md:max-w-xl lg:max-w-6xl flex-1">
            <div 
              ref={orbitWrapperRef} 
              className="will-change-[transform,opacity,filter]"
            >
              <SphereOrbit
                activeCategory={activeCategory}
                onCategoryChange={handleCategoryChange}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}