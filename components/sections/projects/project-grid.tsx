"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown } from "lucide-react";
import type { SanityProjectCard } from "@/types/sanity";
import { ProjectPreviewFrame } from "./project-preview-frame";
import { ProjectIndex } from "./project-index";

const ProjectDetailModal = dynamic(
  () => import("./project-detail-modal").then((m) => m.ProjectDetailModal),
  { ssr: false }
);

gsap.registerPlugin(ScrollTrigger);

const STEP_VH = 1; // jarak scroll per project
const HOLD_VH = 1; // jeda sebelum project terakhir melebur
const TRANSITION_VH = 0.5; // panjang scroll saat dissolve

const clamp = (v: number) => Math.min(1, Math.max(0, v));

interface ProjectGridProps {
  projects: SanityProjectCard[];
  sectionClassName?: string;
  containerClassName?: string;
}

export function ProjectGrid({ projects }: ProjectGridProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [detailOpen, setDetailOpen] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const total = projects.length;


  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    if (!section || !stage) return;

    const mm = gsap.matchMedia();

    mm.add("(max-width: 1023px)", () => {
      gsap.fromTo(
        stage,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          ease: "power2.out",
          scrollTrigger: {
            trigger: section,
            start: "top 85%",
            end: "top 30%",
            scrub: 1,
          },
        }
      );
    });

    return () => mm.revert();
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    const contactEl = document.getElementById("contact");
    if (!section || !contactEl) return;

    const ctx = gsap.context(() => {
      const card = section.querySelector("[data-project-card]");
      const chromeItems = section.querySelectorAll("[data-project-chrome]");

      if (card) {
        gsap.set(card, { opacity: 1 });
        ScrollTrigger.create({
          trigger: contactEl,
          start: "top bottom",
          end: "top bottom+=1",
          onEnter: () => gsap.set(card, { opacity: 0 }),     
          onLeaveBack: () => gsap.set(card, { opacity: 1 }),
        });
      }

      if (chromeItems.length > 0) {
        gsap.to(chromeItems, {
          y: -70,
          opacity: 0,
          ease: "power2.inOut",
          stagger: 0.03,
          scrollTrigger: {
            trigger: contactEl,
            start: "top bottom",
            end: "top 35%",
            scrub: 0.8,
          },
        });
      }
    }, section);

    return () => ctx.revert();
  }, []);


  useEffect(() => {
    const section = sectionRef.current;
    if (!section || total <= 1) return;

    const mm = gsap.matchMedia();

    mm.add("(max-width: 1023px)", () => {
      const stepDist = () => window.innerHeight * STEP_VH * (total - 1);
      const holdDist = () => window.innerHeight * HOLD_VH;
      const dissolveDist = () => window.innerHeight * TRANSITION_VH;

      ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: () => `+=${stepDist() + holdDist() + dissolveDist()}`,
        pin: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const offset = self.scroll() - self.start;
          const cDist = stepDist();
          window.dispatchEvent(
            new CustomEvent("carousel-progress", { detail: clamp(offset / cDist) })
          );
          window.dispatchEvent(
            new CustomEvent("dissolve-progress", {
              detail: clamp((offset - cDist - holdDist()) / dissolveDist()),
            })
          );
        },
      });
    });

    return () => mm.revert();
  }, [total]);

  useEffect(() => {
    if (total <= 1) return;

    const onCarousel = (e: Event) => {
      const cp = (e as CustomEvent<number>).detail;
      setActiveIndex(Math.round(cp * (total - 1)));
    };

    window.addEventListener("carousel-progress", onCarousel);
    return () => window.removeEventListener("carousel-progress", onCarousel);
  }, [total]);

  if (total === 0) {
    return (
      <section
        id="projects"
        className="relative flex min-h-dvh items-center justify-center"
      >
        <p className="font-mono text-xs uppercase tracking-widest text-muted">
          No projects published yet.
        </p>
      </section>
    );
  }

  const safeIndex = activeIndex % total;
  const activeProject = projects[safeIndex];
  const prevProject = projects[(safeIndex - 1 + total) % total];
  const nextProject = projects[(safeIndex + 1) % total];

  return (
    <>
      <section
        ref={sectionRef}
        id="projects"
        data-project-count={total}
        data-project-step={STEP_VH}
        data-project-hold={HOLD_VH}
        data-project-transition={TRANSITION_VH}
        className="relative flex min-h-dvh flex-col justify-between overflow-hidden py-12 md:py-16 lg:h-dvh lg:py-8 lg:px-24 xl:px-28"
      >
        <div
          ref={stageRef}
          className="relative z-10 flex min-h-0 flex-1 flex-col justify-between gap-4 will-change-[transform,opacity]"
        >
          <div className="flex flex-1 items-center justify-center px-4 md:px-10">
            <div className="flex w-full items-center justify-center gap-4 lg:block">
              <div className="min-w-0 flex-1 lg:w-full lg:flex-none">
                <ProjectPreviewFrame
                  project={activeProject}
                  prevProject={prevProject}
                  nextProject={nextProject}
                  activeIndex={safeIndex}
                  total={total}
                  onOpenDetail={() => setDetailOpen(true)}
                  onSelectIndex={setActiveIndex}
                />
              </div>

              {total > 1 && (
                <div 
                  data-project-chrome
                  className="flex h-[min(46vh,300px)] w-[2px] shrink-0 flex-col gap-1.5 lg:mx-auto lg:mt-4 lg:h-[2px] lg:w-full lg:max-w-[600px] lg:flex-row lg:items-center lg:gap-2">
                  {projects.map((p, idx) => (
                    <button
                      key={p._id}
                      type="button"
                      aria-label={`Go to ${p.title}`}
                      onClick={() => setActiveIndex(idx)}
                      className="relative w-[2px] flex-1 overflow-hidden rounded-full bg-white/10 cursor-pointer lg:h-[2px] lg:w-auto"
                    >
                      <span
                        className={`block h-full w-full transition-colors duration-300 ${
                          idx === safeIndex
                            ? "bg-primary shadow-[0_0_8px_var(--primary)]"
                            : idx < safeIndex
                              ? "bg-white/40"
                              : "bg-transparent"
                        }`}
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

        <div data-project-chrome className="will-change-[transform,opacity]">
            <ProjectIndex
              projects={projects}
              activeIndex={safeIndex}
              onSelect={setActiveIndex}
            />
          </div>

          <div data-project-chrome className="flex justify-center pt-1">
            <button
              type="button"
              aria-label="Scroll to contact"
              onClick={() =>
                document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })
              }
              className="group inline-flex flex-col items-center gap-2 font-mono text-[10px] tracking-[0.24em] uppercase text-white/45 hover:text-primary transition-colors cursor-pointer"
            >
            </button>
          </div>
        </div>

        {detailOpen && (
          <ProjectDetailModal
            project={activeProject}
            activeIndex={safeIndex}
            total={total}
            nextProject={total > 1 ? nextProject : null}
            onClose={() => setDetailOpen(false)}
            onNext={() => setActiveIndex((prev) => (prev + 1) % total)}
          />
        )}

        <style>{`
          @keyframes scroll-pulse {
            0%, 100% { transform: translateY(-24px); }
            50% { transform: translateY(24px); }
          }
        `}</style>
      </section>

    </>
  );
}