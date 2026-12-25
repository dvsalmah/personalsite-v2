"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import type { IntroLoaderProps } from "@/types/components";
import {
  INTRO_BLINDS_COUNT,
  INTRO_RING_CIRCUMFERENCE,
  INTRO_STATUS_STEPS,
  INTRO_STORAGE_KEY,
  INTRO_DURATION_MOBILE,
  INTRO_DURATION_DESKTOP,
  isMobileDevice,
  getIntroStatus,
} from "@/lib/constants/intro-loader";
import { IntroGauge } from "./intro-gauge";
import { IntroTopBar, IntroBottomBar } from "./intro-bars";

export function IntroLoader({ onComplete }: IntroLoaderProps) {
  const [visible, setVisible] = useState(true);

  const onCompleteRef = useRef(onComplete);
  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  const containerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<SVGCircleElement>(null);
  const orbitDotRef = useRef<SVGGElement>(null);
  const titleRef = useRef<HTMLSpanElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);
  const statusRef = useRef<HTMLSpanElement>(null);
  const syncRef = useRef<HTMLSpanElement>(null);
  const blindsRef = useRef<(HTMLDivElement | null)[]>([]);

useEffect(() => {
  console.log("INTRO MOUNT:", {
    hasVisited: sessionStorage.getItem(INTRO_STORAGE_KEY),
    width: window.innerWidth,
  });

  const hasVisited = sessionStorage.getItem(INTRO_STORAGE_KEY);
  if (hasVisited) {
    setVisible(false);
    onCompleteRef.current?.();
    return;
  }

    const isMobile = isMobileDevice();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const counter = { val: 0 };
    let lastShown = -1;

    const ctx = gsap.context(() => {
      const duration = isMobile ? INTRO_DURATION_MOBILE : INTRO_DURATION_DESKTOP;
      const tl = gsap.timeline({
        onComplete: () => {
          sessionStorage.setItem(INTRO_STORAGE_KEY, "1");
          document.body.style.overflow = prevOverflow;
          setVisible(false);
          onCompleteRef.current?.();
        },
      });

      const updateProgressDom = () => {
        console.log("GSAP TICK:", counter.val, !!progressRef.current);
        const p = counter.val / 100;
        const rounded = Math.round(counter.val);

        if (ringRef.current) {
          ringRef.current.style.strokeDashoffset = String(
            INTRO_RING_CIRCUMFERENCE * (1 - p)
          );
        }
        if (orbitDotRef.current) {
          orbitDotRef.current.style.transform = `rotate(${p * 360}deg)`;
        }

        if (rounded !== lastShown) {
          lastShown = rounded;
          if (progressRef.current) {
            progressRef.current.textContent = String(rounded).padStart(2, "0");
          }
          if (statusRef.current) {
            statusRef.current.textContent = getIntroStatus(rounded);
          }
          if (syncRef.current && rounded === 100) {
            syncRef.current.textContent = "OK";
          }
        }
      };

      tl.fromTo(
        titleRef.current,
        { yPercent: 110, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 0.7, ease: "power4.out" },
        0
      )
        .to(
          counter,
          {
            val: 100,
            duration,
            ease: "power2.inOut",
            onUpdate: updateProgressDom,
          },
          0
        )
        .to(contentRef.current, {
          opacity: 0,
          scale: 0.94,
          duration: 0.35,
          ease: "power3.in",
          delay: 0.14,
        })
        .to(
          blindsRef.current.filter(Boolean),
          {
            yPercent: -100,
            duration: 0.8,
            ease: "expo.inOut",
            stagger: {
              each: 0.055,
              from: "center",
            },
          },
          "-=0.12"
        );
    }, containerRef);

    return () => {
      document.body.style.overflow = prevOverflow;
      ctx.revert();
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      ref={containerRef}
      aria-label="Loading"
      className="fixed inset-0 z-[99999] overflow-hidden select-none"
    >
      <div className="pointer-events-none absolute inset-0 flex">
        {Array.from({ length: INTRO_BLINDS_COUNT }).map((_, i) => (
          <div
            key={i}
            ref={(el) => {
              blindsRef.current[i] = el;
            }}
            className="h-full flex-1 bg-bg/96 backdrop-blur-2xl will-change-transform"
          />
        ))}
      </div>

      <div
        ref={contentRef}
        className="relative z-10 flex h-full w-full flex-col justify-between p-8 sm:p-12 lg:p-16"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-3 top-3 h-3 w-3 border-l border-t border-muted/40 sm:left-5 sm:top-5 lg:left-7 lg:top-7"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-3 top-3 h-3 w-3 border-r border-t border-muted/40 sm:right-5 sm:top-5 lg:right-7 lg:top-7"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-3 left-3 h-3 w-3 border-b border-l border-muted/40 sm:bottom-5 sm:left-5 lg:bottom-7 lg:left-7"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-3 right-3 h-3 w-3 border-b border-r border-muted/40 sm:bottom-5 sm:right-5 lg:bottom-7 lg:right-7"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.14]"
          style={{
            backgroundImage: "radial-gradient(var(--muted) 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />

        <IntroTopBar titleRef={titleRef} />
        <IntroGauge
          progressRef={progressRef}
          statusRef={statusRef}
          ringRef={ringRef}
          orbitDotRef={orbitDotRef}
          initialStatus={INTRO_STATUS_STEPS[0].label}
        />
        <IntroBottomBar syncRef={syncRef} />
      </div>
    </div>
  );
}
