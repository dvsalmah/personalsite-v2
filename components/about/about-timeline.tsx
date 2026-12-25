"use client";

import { motion } from "framer-motion";
import type { Experience } from "@/types";
import { BOTTOM_RIGHT, TOP_LEFT } from "@/lib/data/minimal-chrome.data";
import { BackButton } from "./back-button";
import { TimelineCanvas } from "./timeline-canvas";
import { TimelineNode } from "./timeline-node";

interface AboutTimelineProps {
  experiences: Experience[];
}

export default function AboutTimeline({ experiences }: AboutTimelineProps) {
  return (
    <div className="relative min-h-screen bg-surface text-white selection:bg-white/20">
      <TimelineCanvas nodeCount={experiences.length} />
      <BackButton />

      <main className="relative z-10 mx-auto max-w-5xl px-4 lg:px-6">
<section className="flex min-h-[82vh] items-center justify-start pl-16 sm:pl-26 lg:justify-center lg:pl-0">
          <motion.h1
            data-about-hero
            initial={{ opacity: 0, filter: "blur(8px)", y: 8 }}
            animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="text-2xl md:text-4xl font-semibold tracking-tight text-white"
          >
            Who am I?
          </motion.h1>
        </section>

        <section aria-label="Experience timeline" className="flex flex-col gap-20 md:gap-28 pb-32">
          {experiences.map((item, idx) => (
            <TimelineNode key={`${item.title}-${item.year}-${idx}`} item={item} index={idx} />
          ))}
        </section>

        <footer className="flex flex-col items-center justify-center gap-3 pb-24 text-center">
          <p className="text-base md:text-xl font-medium text-white/90">
            Exploring the edge of engineering.
          </p>
          <div className="flex items-center gap-3 text-xs text-white/45">
            {BOTTOM_RIGHT.links.map((link, idx) => (
              <span key={link.icon} className="flex items-center gap-3">
                {idx > 0 && <span>·</span>}
                <a
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white transition-colors"
                >
                  {link.label}
                </a>
              </span>
            ))}
          </div>
        </footer>
      </main>
    </div>
  );
}
