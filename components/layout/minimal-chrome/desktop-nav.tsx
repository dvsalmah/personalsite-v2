"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { Dot } from "lucide-react";
import { SECTIONS, type SectionId } from "@/lib/data/minimal-chrome.data";

interface DesktopNavProps {
  active: SectionId;
  onNavigate: (e: React.MouseEvent<HTMLAnchorElement>, id: string) => void;
}

const GLASS_PILL_STYLE: React.CSSProperties = {
  background:
    "linear-gradient(135deg, rgba(255,255,255,0.14) 0%, rgba(255,255,255,0.03) 50%, rgba(255,255,255,0.09) 100%)",
  backdropFilter: "blur(12px) saturate(150%)",
  WebkitBackdropFilter: "blur(12px) saturate(150%)",
  boxShadow:
    "inset 0 1px 0 0 rgba(255,255,255,0.4), inset 0 -1px 0 0 rgba(255,255,255,0.14), inset 1px 0 8px rgba(56,189,248,0.22), inset -1px 0 8px rgba(251,146,60,0.16), 0 8px 24px rgba(0,0,0,0.4)",
};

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
      <svg className="hidden" aria-hidden="true">
        <defs>
          <filter id="liquid-glass-lens" x="-20%" y="-20%" width="140%" height="140%">
            <feTurbulence type="fractalNoise" baseFrequency="0.015 0.08" numOctaves="2" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="6" xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </defs>
      </svg>

      <nav
        ref={navRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="pointer-events-auto hidden lg:flex flex-col gap-1 absolute left-8 top-1/2 -translate-y-1/2 font-normal text-sm md:text-md"
      >
        <span
          ref={glassPillRef}
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 h-8 w-28 rounded-full opacity-0"
          style={GLASS_PILL_STYLE}
        />

        {SECTIONS.map((item) => {
          const isActive = active === item.id;
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => onNavigate(e, item.id)}
              className="group relative z-10 flex items-center gap-2 rounded-full px-3 py-1.5 transition-colors duration-300"
            >
              <Dot
                className={`relative z-10 h-5 w-5 -mx-1.5 text-white transition-all duration-300 ${
                  isActive ? "opacity-100 scale-100" : "opacity-0 scale-0 -ml-3"
                }`}
              />
              <span
                className={`relative z-10 transition-all duration-300 ${
                  isActive
                    ? "text-white"
                    : "text-white/50 group-hover:text-white group-hover:[filter:url(#liquid-glass-lens)] group-hover:[text-shadow:-1.5px_0_1px_rgba(56,189,248,0.75),1.5px_0_1px_rgba(251,146,60,0.65)]"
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

