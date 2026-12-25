"use client";

import { INTRO_RING_RADIUS, INTRO_RING_CIRCUMFERENCE } from "@/lib/constants/intro-loader";

interface IntroGaugeProps {
  progressRef: React.RefObject<HTMLSpanElement | null>;
  statusRef: React.RefObject<HTMLSpanElement | null>;
  ringRef: React.RefObject<SVGCircleElement | null>;
  orbitDotRef: React.RefObject<SVGGElement | null>;
  initialStatus: string;
}

export function IntroGauge({
  progressRef,
  statusRef,
  ringRef,
  orbitDotRef,
  initialStatus,
}: IntroGaugeProps) {
  return (
    <div className="relative flex flex-col items-center justify-center">
      <div className="relative flex h-70 w-70 items-center justify-center sm:h-80 sm:w-80">
        <svg
          viewBox="0 0 300 300"
          aria-hidden="true"
          className="absolute inset-0 h-full w-full -rotate-90"
        >
          <circle
            cx="150"
            cy="150"
            r={INTRO_RING_RADIUS - 18}
            fill="none"
            stroke="var(--surface-hover)"
            strokeWidth="1"
            strokeDasharray="3 8"
          />
          <circle
            cx="150"
            cy="150"
            r={INTRO_RING_RADIUS}
            fill="none"
            stroke="var(--surface-hover)"
            strokeWidth="1.5"
          />
          <circle
            ref={ringRef}
            cx="150"
            cy="150"
            r={INTRO_RING_RADIUS}
            fill="none"
            stroke="var(--primary)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray={INTRO_RING_CIRCUMFERENCE}
            strokeDashoffset={INTRO_RING_CIRCUMFERENCE}
            style={{
              filter: "drop-shadow(0 0 6px rgba(241, 167, 198, 0.55))",
            }}
          />
          <g
            ref={orbitDotRef}
            style={{
              transformOrigin: "150px 150px",
              transform: "rotate(0deg)",
            }}
          >
            <circle
              cx={150 + INTRO_RING_RADIUS}
              cy="150"
              r="4"
              fill="var(--text)"
              style={{
                filter: "drop-shadow(0 0 8px var(--primary))",
              }}
            />
          </g>
        </svg>

        <div className="flex flex-col items-center gap-2 text-center">
          <div className="flex items-baseline font-mono tabular-nums leading-none">
            <span
              ref={progressRef}
              className="text-6xl font-semibold tracking-[-0.06em] text-text sm:text-7xl"
            >
              00
            </span>
            <span className="ml-0.5 text-lg font-medium text-primary">
              %
            </span>
          </div>
          <span
            ref={statusRef}
            className="font-mono text-xs tracking-[0.22em] uppercase text-muted"
          >
            {initialStatus}
          </span>
        </div>
      </div>
    </div>
  );
}
