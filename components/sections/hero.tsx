"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { BOTTOM_RIGHT } from "@/lib/data/minimal-chrome.data";

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection({
  sectionClassName,
  containerClassName,
}: {
  sectionClassName?: string;
  containerClassName?: string;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const linksRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const content = contentRef.current;
    const links = linksRef.current;
    if (!section || !content || !links) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      gsap.to([content, links], {
        y: -80,
        opacity: 0,
        stagger: 0.05,
        ease: "power2.in",
        scrollTrigger: {
          trigger: section,
          start: "bottom 95%",
          end: "bottom 30%",
          scrub: 0.8,
        },
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative min-h-screen flex items-center justify-start overflow-hidden"
    >
      <div
        className={`relative z-20 w-full flex items-start justify-start ${containerClassName || ""} ${sectionClassName || ""}`}
      >
        <div
          ref={contentRef}
          className="max-w-prose text-start animate-[hero-rise_0.45s_ease-out_both] will-change-[transform,opacity]"
        >
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold leading-[1.05] text-text">
            Simple on top.
            <br />
            <span
              className="text-transparent bg-clip-text"
              style={{
                backgroundImage:
                  "linear-gradient(90deg, var(--primary) 0%, var(--secondary) 100%)",
              }}
            >
              Powerful underneath.
            </span>
          </h1>
        </div>
      </div>

      {/* Bottom Right*/}
      <div
        ref={linksRef}
        className="pointer-events-auto absolute bottom-6 right-6 z-20 flex flex-wrap items-center justify-end gap-2 md:gap-4 lg:gap-10 text-sm font-medium text-text/80 md:bottom-18 md:text-lg lg:right-24 will-change-[transform,opacity]"
      >
        {BOTTOM_RIGHT.links.map((link) => (
          <a
            key={link.label}
            href={link.href}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-1 lg:gap-2 transition-colors hover:text-text"
          >
            <span className="text-sm md:text-lg lg:text-xl">{link.label}</span>
            <ArrowUpRight
              aria-hidden="true"
              className="h-3 w-3 md:h-8 lg:w-8 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>
        ))}
      </div>

      <style>{`
        @keyframes hero-rise {
          from { transform: translateY(16px); }
          to { transform: translateY(0); }
        }
      `}</style>
    </section>
  );
}
