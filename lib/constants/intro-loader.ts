import type { IntroStatusStep } from "@/types/components";

export const INTRO_STORAGE_KEY = "portfolio_intro_seen";
export const INTRO_BLINDS_COUNT = 5;
export const INTRO_RING_RADIUS = 132;
export const INTRO_RING_CIRCUMFERENCE = 2 * Math.PI * INTRO_RING_RADIUS;

export const isMobileDevice = () => {
  if (typeof window === "undefined") return false;
  return window.innerWidth <= 768;
};

export const INTRO_DURATION_MOBILE = 1.0;
export const INTRO_DURATION_DESKTOP = 1.0;

export const INTRO_STATUS_STEPS: IntroStatusStep[] = [
  { at: 0, label: "BOOTING INTERFACE" },
  { at: 24, label: "SAMPLING PARTICLE FIELD" },
  { at: 55, label: "CALIBRATING 3D SPHERE" },
  { at: 84, label: "SYNCING ARCHIVE" },
  { at: 100, label: "ENTER SYSTEM" },
];

export const INTRO_LABELS = {
  topLeft: "SPACE — 02",
  topRight: "60 FPS / WEBGL",
  bottomLeftPrimary: "INTERACTION LAB",
  bottomLeftSecondary: "LIVE BUILD",
  bottomRightPrimary: "MOTION & UI",
} as const;

export function getIntroStatus(progress: number): string {
  for (let i = INTRO_STATUS_STEPS.length - 1; i >= 0; i--) {
    if (progress >= INTRO_STATUS_STEPS[i].at) {
      return INTRO_STATUS_STEPS[i].label;
    }
  }
  return INTRO_STATUS_STEPS[0].label;
}
