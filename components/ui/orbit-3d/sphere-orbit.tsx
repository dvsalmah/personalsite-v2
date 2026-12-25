"use client";
import { useEffect, useRef, useState } from "react";
import type { PointerEvent as ReactPointerEvent } from "react";
import { ALL_SKILLS, SKILL_CATEGORIES } from "@/lib/data/skills.config";
import type { SphereOrbitProps, Point, Vec3, DragState } from "./types";
import { fibonacciSphere } from "./utils/geometry";
import { toLocal } from "./utils/interaction";
import { useSphereRadius } from "./hooks/use-sphere-radius";
import { useSphereAnimation } from "./hooks/use-sphere-animation";
import { LONG_PRESS_MS, MOVE_TOLERANCE } from "./constants";

export default function SphereOrbit({ onCategoryChange, activeCategory }: SphereOrbitProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const glowRef = useRef<HTMLDivElement | null>(null);
  const tooltipRef = useRef<HTMLDivElement | null>(null);
  const thetaRef = useRef(0);
  const centerRef = useRef<Point>({ x: 0, y: 0 });
  const glowPosRef = useRef<Point>({ x: 0, y: 0 });
  const pointerRef = useRef<Point>({ x: 0, y: 0 });
  const dragRef = useRef<DragState>({
    index: -1,
    pointerId: -1,
    startX: 0,
    startY: 0,
    timer: null,
    active: false,
  });
  const hoverRef = useRef(-1);
  const prevCatRef = useRef(-1);
  const callbackRef = useRef(onCategoryChange);
  const radiusRef = useRef(0);
  const basePosRef = useRef<Vec3[]>([]);
  const isVisibleRef = useRef(false);

  const [hoveredName, setHoveredName] = useState("");
  const [hoveredIndex, setHoveredIndex] = useState(-1);
  const radius = useSphereRadius(containerRef);

  useEffect(() => {
    callbackRef.current = onCategoryChange;
  }, [onCategoryChange]);

  useEffect(() => {
    radiusRef.current = radius;
    basePosRef.current = fibonacciSphere(ALL_SKILLS.length, radius);
  }, [radius]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    let frameId: number | null = null;

    const autoRotate = () => {
      frameId = null;
      if (!isVisibleRef.current || document.hidden) return;
      if (document.documentElement.dataset.orbitFrozen !== "true") {
        thetaRef.current += 0.0015;
      }
      frameId = requestAnimationFrame(autoRotate);
    };

    const startRotate = () => {
      if (frameId === null && isVisibleRef.current && !document.hidden) {
        frameId = requestAnimationFrame(autoRotate);
      }
    };

    const stopRotate = () => {
      if (frameId !== null) {
        cancelAnimationFrame(frameId);
        frameId = null;
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisibleRef.current = entry.isIntersecting;
        if (entry.isIntersecting) {
          startRotate();
        } else {
          stopRotate();
        }
      },
      { rootMargin: "150px", threshold: 0 }
    );

    observer.observe(el);

    const onVisibilityChange = () => {
      if (document.hidden) stopRotate();
      else startRotate();
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      stopRotate();
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, []);

  useSphereAnimation(
    {
      containerRef,
      itemRefs,
      glowRef,
      tooltipRef,
      thetaRef,
      centerRef,
      glowPosRef,
      pointerRef,
      dragRef,
      hoverRef,
      prevCatRef,
      callbackRef,
      radiusRef,
      basePosRef,
    },
    ALL_SKILLS.length
  );

  const handleIconPointerDown = (e: ReactPointerEvent<HTMLDivElement>, index: number) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;

    const d = dragRef.current;
    if (d.timer !== null) window.clearTimeout(d.timer);

    d.index = index;
    d.pointerId = e.pointerId;
    d.startX = e.clientX;
    d.startY = e.clientY;
    d.active = false;
    pointerRef.current = toLocal(containerRef.current, e.clientX, e.clientY);

    d.timer = window.setTimeout(() => {
      d.timer = null;
      d.active = true;
      containerRef.current?.setPointerCapture(d.pointerId);
    }, LONG_PRESS_MS);
  };

  const handleContainerPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const d = dragRef.current;
    pointerRef.current = toLocal(containerRef.current, e.clientX, e.clientY);

    if (d.timer !== null && Math.hypot(e.clientX - d.startX, e.clientY - d.startY) > MOVE_TOLERANCE) {
      window.clearTimeout(d.timer);
      d.timer = null;
      d.index = -1;
    }
  };

  const handleContainerPointerUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    const d = dragRef.current;
    if (d.timer !== null) {
      window.clearTimeout(d.timer);
      d.timer = null;
    }

    if (d.active) {
      pointerRef.current = toLocal(containerRef.current, e.clientX, e.clientY);
      centerRef.current = { ...pointerRef.current };
    }

    d.active = false;
    d.index = -1;
  };

  return (
    <div
      ref={containerRef}
      role="region"
      aria-label="Interactive 3D skill sphere"
      onPointerMove={handleContainerPointerMove}
      onPointerUp={handleContainerPointerUp}
      onPointerCancel={handleContainerPointerUp}
      className="relative flex h-120 w-full select-none items-center justify-center md:h-160 lg:h-200"
    >
      <div
        ref={glowRef}
        aria-hidden="true"
        className="pointer-events-none absolute h-120 w-120 rounded-full transition-[background] duration-600 ease-in-out md:h-160 md:w-160 lg:h-200 lg:w-200"
      />

      {ALL_SKILLS.map((skill, i) => {
        const Icon = skill.icon;
        const catIdx = skill.categoryIndex ?? 0;
        const cat = SKILL_CATEGORIES[catIdx];
        const isActive = catIdx === activeCategory;
        const isFocused = hoveredIndex === i;
        const isDimmed = hoveredIndex >= 0 && !isFocused;

        return (
          <div
            key={`${skill.name}-${i}`}
            data-skill-node
            ref={el => { itemRefs.current[i] = el; }}
            onPointerDown={e => handleIconPointerDown(e, i)}
            onMouseEnter={() => {
              hoverRef.current = i;
              setHoveredIndex(i);
              setHoveredName(skill.name);
              if (catIdx !== activeCategory) {
                callbackRef.current(catIdx);
              }
            }}
            onMouseLeave={() => {
              hoverRef.current = -1;
              setHoveredIndex(-1);
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                hoverRef.current = i;
                setHoveredIndex(i);
                setHoveredName(skill.name);
                if (catIdx !== activeCategory) {
                  callbackRef.current(catIdx);
                }
              }
            }}
            className="absolute left-1/2 top-1/2 cursor-grab will-change-[transform,opacity] active:cursor-grabbing"
            role="button"
            tabIndex={0}
            aria-label={`${skill.name} skill`}
          >
            <div>
              <Icon
                className={`h-10 w-10 transition-colors duration-400 md:h-12 md:w-12 lg:h-17 lg:w-17 ${
                  isFocused
                    ? "text-white"
                    : isDimmed
                      ? "text-white/25"
                      : isActive
                        ? ""
                        : "text-white/65"
                }`}
                style={
                  hoveredIndex < 0 && isActive ? { color: cat.color } : undefined
                }
                aria-hidden="true"
              />
            </div>
          </div>
        );
      })}

      <div
        ref={tooltipRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 z-[10000] px-2 py-1 text-sm font-mono text-white opacity-0"
      >
        {hoveredName}
      </div>
    </div>
  );
}