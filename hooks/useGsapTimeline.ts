"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import type gsapType from "gsap";

interface UseGsapTimelineOptions {
  autoPlay?: boolean;
  autoRevert?: boolean;
}

interface UseGsapTimelineReturn {
  timeline: gsap.core.Timeline | null;
  rebuild: () => void;
  play: () => void;
  pause: () => void;
  kill: () => void;
}

export function useGsapTimeline(
  factory: () => gsap.core.Timeline,
  options: UseGsapTimelineOptions = {}
): UseGsapTimelineReturn {
  const { autoPlay = true, autoRevert = true } = options;
  const timelineRef = useRef<gsap.core.Timeline | null>(null);

  const rebuild = () => {
    if (timelineRef.current) {
      timelineRef.current.kill();
    }
    timelineRef.current = factory();
    if (autoPlay && timelineRef.current) {
      timelineRef.current.play();
    }
  };

  useEffect(() => {
    rebuild();

    return () => {
      if (autoRevert && timelineRef.current) {
        timelineRef.current.kill();
      }
      timelineRef.current = null;
    };
  }, []);

  return {
    timeline: timelineRef.current,
    rebuild,
    play: () => timelineRef.current?.play(),
    pause: () => timelineRef.current?.pause(),
    kill: () => {
      timelineRef.current?.kill();
      timelineRef.current = null;
    },
  };
}
