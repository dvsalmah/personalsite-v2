"use client";

import type { CSSProperties } from "react";

export const LIQUID_GLASS_PILL_STYLE: CSSProperties = {
  background:
    "linear-gradient(135deg, rgba(255,255,255,0.14) 0%, rgba(255,255,255,0.03) 50%, rgba(255,255,255,0.09) 100%)",
  backdropFilter: "blur(12px) saturate(150%)",
  WebkitBackdropFilter: "blur(12px) saturate(150%)",
  boxShadow:
    "inset 0 1px 0 0 rgba(255,255,255,0.4), inset 0 -1px 0 0 rgba(255,255,255,0.14), inset 1px 0 8px rgba(56,189,248,0.22), inset -1px 0 8px rgba(251,146,60,0.16), 0 8px 24px rgba(0,0,0,0.4)",
};

export const LIQUID_GLASS_TEXT_HOVER_CLASS =
  "group-hover:text-white group-hover:[filter:url(#liquid-glass-lens)] group-hover:[text-shadow:-1.5px_0_1px_rgba(56,189,248,0.75),1.5px_0_1px_rgba(251,146,60,0.65)]";

export function LiquidGlassFilter() {
  return (
    <svg className="hidden" aria-hidden="true">
      <defs>
        <filter id="liquid-glass-lens" x="-20%" y="-20%" width="140%" height="250%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.015 0.08"
            numOctaves="2"
            result="noise"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="noise"
            scale="6"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </defs>
    </svg>
  );
}

