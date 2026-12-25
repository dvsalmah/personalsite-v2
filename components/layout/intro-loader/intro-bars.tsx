"use client";

import { INTRO_LABELS } from "@/lib/constants/intro-loader";

interface IntroTopBarProps {
  titleRef: React.RefObject<HTMLSpanElement | null>;
}

export function IntroTopBar({ titleRef }: IntroTopBarProps) {
  return (
    <div className="relative flex items-center justify-between font-mono text-xs md:text-sm ld:text-md  tracking-[0.24em] uppercase text-muted">
      <div className="flex items-center gap-2.5 overflow-hidden">
        <span
          className="h-1.5 w-1.5 rounded-full bg-primary"
          style={{ boxShadow: "0 0 10px var(--primary)" }}
        />
        <span ref={titleRef} className="inline-block text-text">
          {INTRO_LABELS.topLeft}
        </span>
      </div>
      <span className="tabular-nums">{INTRO_LABELS.topRight}</span>
    </div>
  );
}

interface IntroBottomBarProps {
  syncRef: React.RefObject<HTMLSpanElement | null>;
}

export function IntroBottomBar({ syncRef }: IntroBottomBarProps) {
  return (
    <div className="relative flex items-end justify-between font-mono text-xs md:text-sm ld:text-md tracking-[0.2em] uppercase text-muted/80">
      <div className="flex flex-col gap-1">
        <span>{INTRO_LABELS.bottomLeftPrimary}</span>
        <span className="text-muted/50">
          {INTRO_LABELS.bottomLeftSecondary}
        </span>
      </div>
      <div className="flex flex-col items-end gap-1">
        <span className="text-text/80">
          {INTRO_LABELS.bottomRightPrimary}
        </span>
        <span ref={syncRef} className="text-primary/80">
          SYNC
        </span>
      </div>
    </div>
  );
}
