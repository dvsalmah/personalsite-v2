"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Code2 } from "lucide-react";
import type { ProjectDetailModalProps } from "@/types/components";
import {
  formatCounter,
  getProjectGallery,
  getProjectPrimaryTag,
  getProjectContextLabel,
} from "./project-helpers";

export function ProjectDetailModal({
  project,
  activeIndex,
  total,
  nextProject,
  onClose,
  onNext,
}: ProjectDetailModalProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [project, onClose]);

  if (!mounted) return null;

  const gallery = project ? getProjectGallery(project) : [];
  const liveLink = project?.liveUrl || project?.liveDemoUrl;
  const repoLink = project?.repoUrl || project?.githubUrl;

  return createPortal(
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={project.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[9999] overflow-hidden bg-[#050914]/98 text-white backdrop-blur-2xl"
        >
          <div className="pointer-events-none fixed left-8 top-1/2 z-20 hidden -translate-y-1/2 flex-col gap-32 font-mono text-xs tracking-widest text-white/55 lg:flex">
            <span className="font-sans text-xs tracking-normal text-white/90">
              {project.title}
            </span>
            <span>{formatCounter(activeIndex, total)}</span>
          </div>

          <div className="mx-auto flex h-full w-full max-w-[1440px] flex-col lg:flex-row">
            <div className="flex w-full shrink-0 flex-row gap-4 overflow-x-auto px-6 pt-16 pb-4 snap-x snap-mandatory lg:h-full lg:w-1/2 lg:flex-col lg:gap-6 lg:overflow-x-hidden lg:overflow-y-auto lg:py-16 lg:pl-28 lg:pr-8">
              {gallery.length > 0 ? (
                gallery.map((src, idx) => (
                  <div
                    key={src}
                    className="relative block w-[82vw] max-w-[420px] shrink-0 snap-center overflow-hidden rounded-sm border border-white/10 bg-white/[0.03] lg:w-full lg:max-w-none"
                  >
                    <img
                      src={src}
                      alt={`${project.title} preview ${idx + 1}`}
                      className="block aspect-[16/10] w-full object-cover lg:aspect-auto lg:h-auto"
                    />
                  </div>
                ))
              ) : (
                <div className="flex aspect-[16/10] w-full shrink-0 items-center justify-center rounded-sm border border-white/10 bg-white/[0.02] font-mono text-xs uppercase tracking-widest text-white/40">
                  No preview available
                </div>
              )}
            </div>

            <div className="flex w-full flex-1 flex-col justify-start gap-6 overflow-y-auto px-6 pt-2 pb-10 lg:h-full lg:w-1/2 lg:justify-center lg:gap-8 lg:py-16 lg:pl-8 lg:pr-20">
              <div>
                <p className="mb-3 font-mono text-xs tracking-[0.22em] uppercase text-white/40 lg:hidden">
                  {formatCounter(activeIndex, total)} — {project.title}
                </p>
                <p className="text-base leading-relaxed text-white/85 md:text-lg">
                  {project.overview || project.description || project.tagline}
                </p>
                {project.description && project.overview && (
                  <p className="mt-4 text-sm leading-relaxed text-white/60 md:text-base">
                    {project.description}
                  </p>
                )}
              </div>

              <dl className="grid grid-cols-[100px_1fr] gap-y-2.5 font-mono text-xs uppercase tracking-[0.14em]">
                <dt className="text-white/35">Year</dt>
                <dd className="text-white/85">{project.year || "2025"}</dd>

                <dt className="text-white/35">Context</dt>
                <dd className="text-white/85">{getProjectContextLabel(project)}</dd>

                <dt className="text-white/35">Category</dt>
                <dd className="text-white/85">{getProjectPrimaryTag(project)}</dd>

                {(project.technologies?.length || project.tags?.length) ? (
                  <>
                    <dt className="text-white/35">Stack</dt>
                    <dd className="normal-case tracking-normal text-white/65">
                      {(project.technologies || project.tags || []).join(" · ")}
                    </dd>
                  </>
                ) : null}
              </dl>

              {(liveLink || repoLink) && (
                <div className="flex flex-wrap items-center gap-4 pt-1">
                  {liveLink && (
                    <a
                      href={liveLink}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 border border-primary/20 px-3.5 py-1.5 font-mono text-xs uppercase tracking-wider text-white/85 transition-colors hover:bg-primary hover:text-surface"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      Live Demo
                    </a>
                  )}
                  {repoLink && (
                    <a
                      href={repoLink}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 border border-primary/20 px-3.5 py-1.5 font-mono text-xs uppercase tracking-wider text-white/70 transition-colors hover:border-primary/60 hover:text-primary"
                    >
                      <Code2 className="h-3.5 w-3.5" />
                      Source
                    </a>
                  )}
                </div>
              )}

              <div className="flex flex-col items-start gap-6 border-t border-primary/10 pt-6">
                {nextProject && total > 1 && (
                  <button
                    type="button"
                    onClick={onNext}
                    className="group flex cursor-pointer items-center gap-4 font-mono text-xs uppercase tracking-[0.18em]"
                  >
                    <span className="text-primary/35">Next</span>
                    <span className="text-white/85 underline-offset-4 group-hover:text-primary group-hover:underline">
                      {nextProject.title}
                    </span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={onClose}
                  className="cursor-pointer bg-primary px-3.5 py-1.5 font-mono text-xs font-medium uppercase tracking-[0.2em] text-surface transition-colors hover:bg-primary/85"
                >
                  Click to close
                </button>
              </div>
            </div>
          </div>
        </motion.div>

      )}
    </AnimatePresence>,
    document.body
  );
}
