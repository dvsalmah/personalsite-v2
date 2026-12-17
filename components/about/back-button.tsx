"use client";

import { useRef } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { ArrowLeft } from "lucide-react";
import {
  LIQUID_GLASS_PILL_STYLE,
  LIQUID_GLASS_TEXT_HOVER_CLASS,
  LiquidGlassFilter,
} from "@/components/ui/liquid-glass-filter";

export function BackButton() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const pillRef = useRef<HTMLSpanElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const wrap = wrapRef.current;
    const pill = pillRef.current;
    if (!wrap || !pill) return;

    const rect = wrap.getBoundingClientRect();
    const pillW = pill.offsetWidth || 88;
    const pillH = pill.offsetHeight || 34;

    const x = Math.max(-6, Math.min(rect.width - pillW + 6, e.clientX - rect.left - pillW / 2));
    const y = Math.max(-4, Math.min(rect.height - pillH + 4, e.clientY - rect.top - pillH / 2));

    gsap.to(pill, {
      x,
      y,
      opacity: 1,
      scale: 1,
      duration: 0.3,
      ease: "power3.out",
      overwrite: "auto",
    });
  };

  const handleMouseLeave = () => {
    const pill = pillRef.current;
    if (!pill) return;

    gsap.to(pill, {
      opacity: 0,
      scale: 0.92,
      duration: 0.25,
      ease: "power2.out",
      overwrite: "auto",
    });
  };

  return (
    <>
      <LiquidGlassFilter />
      <header className="fixed top-6 left-5 z-30 lg:top-1/2 lg:left-8 lg:-translate-y-1/2">
        <div
          ref={wrapRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="relative inline-flex"
        >
          <span
            ref={pillRef}
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-0 h-9 w-22 rounded-full opacity-0"
            style={LIQUID_GLASS_PILL_STYLE}
          />

          <Link
            href="/"
            className="group relative z-10 inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-sm md:text-lg text-white/60 transition-colors duration-300"
          >
            <ArrowLeft className="h-5 w-5 transition-transform duration-300 group-hover:-translate-x-0.5 group-hover:text-white" />
            <span className={`transition-all duration-300 ${LIQUID_GLASS_TEXT_HOVER_CLASS}`}>
              Back
            </span>
          </Link>
        </div>
      </header>
    </>
  );
}