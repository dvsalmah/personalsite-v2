"use client";

import type { ProjectIndexProps } from "@/types/components";
import { getProjectPrimaryTag } from "./project-helpers";

export function ProjectIndex({ projects, activeIndex, onSelect }: ProjectIndexProps) {
  const active = projects[activeIndex];

  return (
    <div className="flex w-full flex-col justify-between gap-6 px-6 md:px-10 lg:flex-row lg:items-end lg:px-12">
      <ul className="flex flex-col gap-1 font-mono text-xs md:text-xs uppercase tracking-[0.12em]">
        {projects.map((item, idx) => {
          const isActive = idx === activeIndex;
          return (
            <li key={item._id}>
              <button
                type="button"
                onClick={() => onSelect(idx)}
                className={`flex items-center gap-6 text-left transition-colors duration-300 cursor-pointer ${
                  isActive ? "text-text" : "text-white/35 hover:text-white/75"
                }`}
              >
                <span
                  className={`min-w-35 border-l-2 px-2 py-0.5 transition-colors duration-300 ${
                    isActive
                      ? "border-primary bg-white text-surface font-medium shadow-[0_0_20px_rgba(241,167,198,0.28)]"
                      : "border-transparent"
                  }`}
                >
                  {item.title}
                </span>
                <span
                  className={`hidden sm:inline transition-colors duration-300 ${
                    isActive ? "text-primary" : "text-border/60"
                  }`}
                >
                  {getProjectPrimaryTag(item)}
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      <div
        key={active?._id}
        className="max-w-sm rounded-sm border border-primary/25 bg-surface/60 px-4 py-3 text-left lg:text-right backdrop-blur-md shadow-[0_0_24px_rgba(241,167,198,0.12)] transition-opacity duration-500 animate-in fade-in"
      >
        <p className="text-xs md:text-sm leading-relaxed text-text drop-shadow-[0_0_12px_rgba(241,167,198,0.22)]">
          {active?.tagline ||
            active?.description ||
            "Selected project built with modern web technologies."}
        </p>
        <p className="mt-2 font-mono text-xs tracking-[0.22em] uppercase text-primary/80">
          Selected Work.
        </p>
      </div>
    </div>
  );
}
