"use client";

import { useEffect, useRef, useCallback } from "react";

interface ScrollContainmentOptions {
  wheelCooldown?: number;
  edgeHoldTime?: number;
  minDelta?: number;
  onEdgeReached?: (direction: "top" | "bottom") => void;
  onDirectionChange?: (direction: "up" | "down") => void;
}

interface UseScrollContainmentReturn {
  ref: React.RefObject<HTMLElement | null>;
  state: {
    isAtTop: boolean;
    isAtBottom: boolean;
    isLocked: boolean;
    direction: "up" | "down" | null;
  };
}

export function useScrollContainment(
  options: ScrollContainmentOptions = {}
): UseScrollContainmentReturn {
  const {
    wheelCooldown = 650,
    edgeHoldTime = 550,
    minDelta = 18,
    onEdgeReached,
    onDirectionChange,
  } = options;

  const sectionRef = useRef<HTMLElement>(null);
  const lastWheelRef = useRef(0);
  const lastDirectionRef = useRef<"up" | "down" | null>(null);
  const edgeTimestampRef = useRef<number | null>(null);
  const edgeDirectionRef = useRef<"top" | "bottom" | null>(null);
  const isLockedRef = useRef(false);

  const isAtTopRef = useRef(false);
  const isAtBottomRef = useRef(false);

  const handleWheel = useCallback(
    (e: WheelEvent) => {
      const section = sectionRef.current;
      if (!section) return;

      const rect = section.getBoundingClientRect();
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const visibleW = Math.max(0, Math.min(rect.right, vw) - Math.max(rect.left, 0));
      const visibleH = Math.max(0, Math.min(rect.bottom, vh) - Math.max(rect.top, 0));
      const isSectionActive = visibleW >= vw * 0.98 && visibleH >= vh * 0.98;

      if (!isSectionActive) {
        edgeTimestampRef.current = null;
        edgeDirectionRef.current = null;
        isLockedRef.current = false;
        return;
      }

      if (Math.abs(e.deltaY) < minDelta) return;

      const now = Date.now();
      const isScrollingDown = e.deltaY > 0;
      const isScrollingUp = e.deltaY < 0;

      const currentDirection = isScrollingDown ? "down" : "up";
      if (lastDirectionRef.current !== currentDirection) {
        lastDirectionRef.current = currentDirection;
        onDirectionChange?.(currentDirection);
      }

      const isAtEdgeTop = isScrollingUp;
      const isAtEdgeBottom = isScrollingDown;

      if ((isScrollingDown && isAtEdgeBottom) || (isScrollingUp && isAtEdgeTop)) {
        const edgeDir = isScrollingDown ? "bottom" : "top";

        if (edgeDirectionRef.current !== edgeDir) {
          edgeDirectionRef.current = edgeDir;
          edgeTimestampRef.current = now;
          e.preventDefault();
          e.stopPropagation();
          onEdgeReached?.(edgeDir);
          isLockedRef.current = true;
          return;
        }
        if (now - (edgeTimestampRef.current ?? 0) < edgeHoldTime) {
          e.preventDefault();
          e.stopPropagation();
          isLockedRef.current = true;
          return;
        }

        isLockedRef.current = false;
        return;
      }

      edgeTimestampRef.current = null;
      edgeDirectionRef.current = null;
      isLockedRef.current = false;
      e.preventDefault();
      e.stopPropagation();
      if (now - lastWheelRef.current < wheelCooldown) return;
      lastWheelRef.current = now;
    },
    [wheelCooldown, edgeHoldTime, minDelta, onEdgeReached, onDirectionChange]
  );

  useEffect(() => {
    window.addEventListener("wheel", handleWheel, { passive: false, capture: true });
    return () => window.removeEventListener("wheel", handleWheel, { capture: true });
  }, [handleWheel]);

  return {
    ref: sectionRef,
    state: {
      isAtTop: isAtTopRef.current,
      isAtBottom: isAtBottomRef.current,
      isLocked: isLockedRef.current,
      direction: lastDirectionRef.current,
    },
  };
}
