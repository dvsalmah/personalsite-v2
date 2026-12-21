"use client";

import { motion, AnimatePresence } from "framer-motion";
import type { ProjectPreviewFrameProps } from "@/types/components";
import { MoveUpRight } from "lucide-react";
import {
  formatCounter,
  getProjectCover,
  getProjectPrimaryTag,
  getProjectContextLabel,
} from "./project-helpers";

export function ProjectPreviewFrame({
  project,
  prevProject,
  nextProject,
  activeIndex,
  total,
  onOpenDetail,
  onSelectIndex,
}: ProjectPreviewFrameProps) {
  const cover = getProjectCover(project);
  const prevCover = getProjectCover(prevProject);
  const nextCover = getProjectCover(nextProject);
  const prevIdx = (activeIndex - 1 + total) % total;
  const nextIdx = (activeIndex + 1) % total;

  return (
    <div
      className="relative flex w-full flex-col items-center justify-center py-6 md:py-10 lg:px-10"
      style={{ perspective: "1200px" }}
    >
      <div
        data-project-chrome
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-full mb-4 lg:inset-y-0 lg:bottom-auto lg:top-1/3 lg:flex lg:items-center lg:justify-center lg:translate-y-0 overflow-hidden select-none px-4 text-center lg:px-20"
      >
        <AnimatePresence mode="wait">
          <motion.p
            key={project._id}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -18 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="truncate text-3xl md:text-7xl font-semibold uppercase tracking-[-0.04em] leading-none text-primary/25 sm:text-[8.5vw] md:text-[7vw] lg:text-[6vw]"
          >
            {project.title}
          </motion.p>
        </AnimatePresence>
      </div>

      <span 
        data-project-chrome
        className="hidden lg:block absolute left-4 top-1/2 -translate-y-1/2 font-mono text-xl tracking-widest text-white/45">
        {formatCounter(activeIndex, total)}
      </span>
      <span className="hidden lg:block absolute right-4 top-1/2 -translate-y-1/2 font-mono text-xl tracking-widest text-text/45 uppercase">
        {project.year}
      </span>

      {total > 1 && activeIndex > 0 && (
        <button
          data-project-chrome
          type="button"
          onClick={() => onSelectIndex(prevIdx)}
          aria-label={`View previous project: ${prevProject.title}`}
          style={{ transform: "rotateX(28deg) scale(0.9)" }}
          className="mb-2 hidden h-14 w-96 origin-bottom overflow-hidden rounded-sm opacity-30 transition-all duration-500 hover:opacity-60 lg:block cursor-pointer"
        >
          {prevCover ? (
            <img
              src={prevCover}
              alt=""
              className="h-full w-full object-cover object-bottom"
            />
          ) : (
            <div className="h-full w-full bg-white/5" />
          )}
        </button>
      )}

      <div 
        data-project-card
        className="relative w-full max-w-[320px] sm:max-w-[440px] md:max-w-[520px] lg:max-w-[560px]">
        <div className="mb-2 flex items-center justify-between font-mono text-xs tracking-[0.18em] uppercase text-white/50">
          <span>{getProjectContextLabel(project)}</span>
          <span className="lg:hidden">{formatCounter(activeIndex, total)}</span>
        </div>

        <AnimatePresence mode="wait">
          <motion.button
            key={project._id}
            type="button"
            data-project-card
            onClick={onOpenDetail}
            aria-label={`Open details for ${project.title}`}
            initial={{ opacity: 0, clipPath: "inset(50% 0% 50% 0%)", skewY: -4, filter: "blur(10px) brightness(1.6)" }}
            animate={{ opacity: 1, clipPath: "inset(0% 0% 0% 0%)", skewY: 0, filter: "blur(0px) brightness(1)" }}
            exit={{ opacity: 0, clipPath: "inset(50% 0% 50% 0%)", skewY: 4, filter: "blur(10px) brightness(0.6)" }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
            className="group relative block aspect-[16/9] w-full overflow-hidden bg-border/30 cursor-pointer focus:outline-none"
          >
            <span aria-hidden="true" className="pointer-events-none absolute top-0 left-0 z-10 h-3.5 w-3.5 border-t border-l border-white/60 transition-transform duration-300 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5" />
            <span aria-hidden="true" className="pointer-events-none absolute top-0 right-0 z-10 h-3.5 w-3.5 border-t border-r border-white/60 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            <span aria-hidden="true" className="pointer-events-none absolute bottom-0 left-0 z-10 h-3.5 w-3.5 border-b border-l border-white/60 transition-transform duration-300 group-hover:-translate-x-0.5 group-hover:translate-y-0.5" />
            <span aria-hidden="true" className="pointer-events-none absolute bottom-0 right-0 z-10 h-3.5 w-3.5 border-b border-r border-white/60 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />

            {cover ? (
              <img
                src={cover}
                alt={project.title}
                crossOrigin="anonymous"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center font-mono text-xs uppercase tracking-widest text-white/40">
                {project.title}
              </div>
            )}

            <div className="pointer-events-none absolute inset-0 hidden items-center justify-center bg-black/0 transition-colors duration-300 lg:flex lg:group-hover:bg-black/25">
              <span className="border border-white/40 bg-black/50 px-3 py-1 font-mono text-xs tracking-[0.2em] uppercase text-white opacity-0 backdrop-blur-sm transition-opacity duration-300 lg:group-hover:opacity-100">
                Open Project
              </span>
            </div>

            <div className="pointer-events-none absolute right-2.5 bottom-2.5 z-10 flex items-center gap-1.5 border border-white/20 bg-surface/75 px-2.5 py-1 font-mono text-xs md:text-xs tracking-[0.18em] uppercase text-text/90 backdrop-blur-md lg:hidden">
              <span>Tap to view</span>
              <MoveUpRight className="h-1.5 w-1.5 md:w-3 md:h-3" />
            </div>
          </motion.button>
        </AnimatePresence>

        <div className="mt-2 flex items-center justify-end font-mono text-xs tracking-[0.18em] uppercase text-white/50">
          <span>{getProjectPrimaryTag(project)}</span>
        </div>
      </div>

      {total > 1 && activeIndex < total - 1 && (
        <button
          data-project-chrome
          type="button"
          onClick={() => onSelectIndex(nextIdx)}
          aria-label={`View next project: ${nextProject.title}`}
          style={{ transform: "rotateX(-28deg) scale(0.9)" }}
          className="mt-2 hidden h-14 w-96 origin-top overflow-hidden rounded-sm opacity-30 transition-all duration-500 hover:opacity-60 lg:block cursor-pointer"
        >
          {nextCover ? (
            <img
              src={nextCover}
              alt=""
              className="h-full w-full object-cover object-top"
            />
          ) : (
            <div className="h-full w-full bg-white/5" />
          )}
        </button>
      )}
    </div>
  );
}
