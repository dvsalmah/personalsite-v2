"use client";

import type { Experience } from "@/types";

interface TimelineNodeProps {
  item: Experience;
  index: number;
}

export function TimelineNode({ item, index }: TimelineNodeProps) {
  const isLeftOnDesktop = index % 2 === 0;

  return (
    <article
      data-timeline-node={index}
      className={`relative pl-18 pr-2 sm:pl-26 sm:pr-4 text-left will-change-transform lg:w-full ${
        isLeftOnDesktop
          ? "lg:pl-0 lg:pr-[56%] lg:text-right"
          : "lg:pl-[56%] lg:pr-0 lg:text-left"
      }`}
      style={{ opacity: 0 }}
    >
      <div
        className={`flex flex-wrap items-baseline gap-x-2.5 gap-y-1 mb-1.5 ${
          isLeftOnDesktop ? "lg:justify-end" : "lg:justify-start"
        }`}
      >
        <span className="text-lg md:text-2xl font-semibold tracking-tight text-primary">
          {item.year}
        </span>
        <span className="text-xs md:text-sm text-white/45 font-mono">
          {item.role}
        </span>
      </div>

      <h3 className="text-sm md:text-base font-medium text-white/90 mb-1.5">
        {item.title}
      </h3>

      <p className="text-xs md:text-sm leading-relaxed text-white/60">
        {item.description}
      </p>

      {item.tech && item.tech.length > 0 && (
        <p className="mt-2.5 font-mono text-xs text-white/40">
          {item.tech.join(" · ")}
        </p>
      )}
    </article>
  );
}
