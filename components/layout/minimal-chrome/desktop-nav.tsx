"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { Dot } from "lucide-react";
import { SECTIONS, type SectionId } from "@/lib/data/minimal-chrome.data";
import {
  LIQUID_GLASS_PILL_STYLE,
  LIQUID_GLASS_TEXT_HOVER_CLASS,
  LiquidGlassFilter,
} from "@/components/ui/liquid-glass-filter";

interface DesktopNavProps {
  active: SectionId;
  onNavigate: (e: React.MouseEvent<HTMLAnchorElement>, id: string) => void;
}

export function DesktopNav({ active, onNavigate }: DesktopNavProps) {
  const navRef = useRef<HTMLElement>(null);
  const glassPillRef = useRef<HTMLSpanElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const nav = navRef.current;
    const pill = glassPillRef.current;
    if (!nav || !pill) return;

    const rect = nav.getBoundingClientRect();
    const pillW = pill.offsetWidth || 100;
    const pillH = pill.offsetHeight || 32;

    const x = Math.max(-8, Math.min(rect.width - pillW + 8, e.clientX - rect.left - pillW / 2));
    const y = Math.max(-4, Math.min(rect.height - pillH + 4, e.clientY - rect.top - pillH / 2));

    gsap.to(pill, { x, y, opacity: 1, scale: 1, duration: 0.35, ease: "power3.out", overwrite: "auto" });
  };

  const handleMouseLeave = () => {
    const pill = glassPillRef.current;
    if (!pill) return;

    gsap.to(pill, { opacity: 0, scale: 0.92, duration: 0.25, ease: "power2.out", overwrite: "auto" });
  };

  return (
    <>
      <LiquidGlassFilter />
      <nav
        ref={navRef}
        aria-label="Primary navigation"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="pointer-events-auto hidden lg:flex flex-col gap-1 absolute left-8 top-1/2 -translate-y-1/2 font-normal text-sm md:text-lg"
      >
        <span
          ref={glassPillRef}
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 h-8 w-28 rounded-full opacity-0"
          style={LIQUID_GLASS_PILL_STYLE}
        />

        {SECTIONS.filter((item) => item.id !== "about").map((item) => {
          const isActive = active === item.id;
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => onNavigate(e, item.id)}
              className="group relative z-10 flex items-center gap-2 rounded-full px-3 py-1.5 transition-colors duration-300"
            >
              <Dot
                aria-hidden="true"
                className={`relative z-10 h-5 w-5 -mx-1.5 text-white transition-[opacity,transform] duration-300 ${
                  isActive ? "opacity-100 scale-100" : "opacity-0 scale-0"
                }`}
              />
              <span
                className={`relative z-10 transition-colors duration-300 ${
                  isActive
                    ? "text-white"
                    : `text-white/50 ${LIQUID_GLASS_TEXT_HOVER_CLASS}`
                }`}
              >
                {item.label}
              </span>
            </a>
          );
        })}
      </nav>
    </>
  );
}

