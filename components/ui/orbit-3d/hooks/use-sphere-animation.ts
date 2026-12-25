import { useEffect, useRef } from "react";
import type { Point, Vec3, SpringState, DragState, ProjectedPoint } from "../types";
import { rotateY, project } from "../utils/geometry";
import { getFrontCategory } from "../utils/category";
import {
  CLUSTER_SPREAD,
  STIFFNESS_BASE,
  STIFFNESS_STEP,
  DAMPING,
  GLOW_LERP,
} from "../constants";

interface AnimationRefs {
  containerRef: React.RefObject<HTMLDivElement | null>;
  itemRefs: React.RefObject<(HTMLDivElement | null)[]>;
  glowRef: React.RefObject<HTMLDivElement | null>;
  tooltipRef: React.RefObject<HTMLDivElement | null>;
  thetaRef: React.RefObject<number>;
  centerRef: React.RefObject<Point>;
  glowPosRef: React.RefObject<Point>;
  pointerRef: React.RefObject<Point>;
  dragRef: React.RefObject<DragState>;
  hoverRef: React.RefObject<number>;
  prevCatRef: React.RefObject<number>;
  callbackRef: React.RefObject<(index: number) => void>;
  radiusRef: React.RefObject<number>;
  basePosRef: React.RefObject<Vec3[]>;
}

export function useSphereAnimation(refs: AnimationRefs, itemCount: number) {
  const springRef = useRef<SpringState>({
    x: [],
    y: [],
    vx: [],
    vy: [],
  });

  useEffect(() => {
    const s = springRef.current;
    const radius = refs.radiusRef.current;
    const base = refs.basePosRef.current;
    const center = refs.centerRef.current;

    if (base.length === itemCount && radius > 0) {
      const rotated = rotateY(base, refs.thetaRef.current);
      const projected = rotated.map(([x, y, z]) => project(x, y, z, radius));
      const order = rotated.map((_, i) => i).sort((a, b) => rotated[a][2] - rotated[b][2]);
      const rank = new Array<number>(itemCount);
      order.forEach((idx, r) => {
        rank[idx] = r;
      });

      s.x = projected.map(p => center.x + p.sx);
      s.y = projected.map(p => center.y + p.sy);
      s.vx = new Array(itemCount).fill(0);
      s.vy = new Array(itemCount).fill(0);

      for (let i = 0; i < itemCount; i++) {
        updateElement(i, refs.itemRefs.current, projected[i], s, rank);
      }
    } else {
      s.x = new Array(itemCount).fill(0);
      s.y = new Array(itemCount).fill(0);
      s.vx = new Array(itemCount).fill(0);
      s.vy = new Array(itemCount).fill(0);
    }

    let raf: number | null = null;
    let isVisible = false;

    const frame = () => {
      raf = null;
      if (!isVisible || document.hidden) return;

      const radius = refs.radiusRef.current;
      const base = refs.basePosRef.current;

      if (base.length === itemCount) {
        const rotated = rotateY(base, refs.thetaRef.current);
        const projected = rotated.map(([x, y, z]) => project(x, y, z, radius));
        const order = rotated.map((_, i) => i).sort((a, b) => rotated[a][2] - rotated[b][2]);
        const rank = new Array<number>(itemCount);
        order.forEach((idx, r) => {
          rank[idx] = r;
        });

        const drag = refs.dragRef.current;
        const dragging = drag.active && drag.index >= 0;
        const pivot = dragging ? projected[drag.index] : null;
        const pointer = refs.pointerRef.current;
        const center = refs.centerRef.current;
        const hi = refs.hoverRef.current;

        for (let i = 0; i < itemCount; i++) {
          const target = calculateTarget(i, dragging, pivot, projected[i], pointer, center);
          updateSpring(i, target, s);

          const isHovered = i === hi && !dragging;
          const p = projected[i];
          updateElement(
            i,
            refs.itemRefs.current,
            isHovered ? { ...p, opacity: 1, scale: Math.max(p.scale, 1) } : p,
            s,
            rank
          );
        }

        if (hi >= 0 && !dragging) {
          const hovEl = refs.itemRefs.current[hi];
          if (hovEl) hovEl.style.zIndex = String(itemCount);
        }

        const glowTarget =
          hi >= 0 && !dragging && s.x[hi] !== undefined
            ? { x: s.x[hi], y: s.y[hi] }
            : center;
        updateGlow(refs.glowRef.current, refs.glowPosRef.current, glowTarget);
        updateTooltip(refs.tooltipRef.current, refs.hoverRef.current, s, dragging);
        updateCategory(rotated, refs.hoverRef.current, refs.prevCatRef, refs.callbackRef);
      }

      raf = requestAnimationFrame(frame);
    };

    const start = () => {
      if (raf === null && isVisible && !document.hidden) {
        raf = requestAnimationFrame(frame);
      }
    };

    const stop = () => {
      if (raf !== null) {
        cancelAnimationFrame(raf);
        raf = null;
      }
    };

    const el = refs.containerRef.current;
    const observer = el
      ? new IntersectionObserver(
          ([entry]) => {
            isVisible = entry.isIntersecting;
            if (entry.isIntersecting) start();
            else stop();
          },
          { rootMargin: "150px", threshold: 0 }
        )
      : null;

    if (el && observer) {
      observer.observe(el);
    } else {
      isVisible = true;
      start();
    }

    const onVisibilityChange = () => {
      if (document.hidden) stop();
      else start();
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      stop();
      observer?.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [refs, itemCount]);

  return springRef;
}

function calculateTarget(
  index: number,
  dragging: boolean,
  pivot: ProjectedPoint | null,
  projected: ProjectedPoint,
  pointer: Point,
  center: Point
): Point {
  if (dragging && pivot) {
    return {
      x: pointer.x + (projected.sx - pivot.sx) * CLUSTER_SPREAD,
      y: pointer.y + (projected.sy - pivot.sy) * CLUSTER_SPREAD,
    };
  }
  return {
    x: center.x + projected.sx,
    y: center.y + projected.sy,
  };
}

function updateSpring(index: number, target: Point, spring: SpringState) {
  const k = STIFFNESS_BASE + (index % 5) * STIFFNESS_STEP;
  spring.vx[index] = (spring.vx[index] + (target.x - spring.x[index]) * k) * DAMPING;
  spring.vy[index] = (spring.vy[index] + (target.y - spring.y[index]) * k) * DAMPING;
  spring.x[index] += spring.vx[index];
  spring.y[index] += spring.vy[index];
}

function updateElement(
  index: number,
  refs: (HTMLDivElement | null)[],
  projected: ProjectedPoint,
  spring: SpringState,
  rank: number[]
) {
  const el = refs[index];
  if (!el) return;

  el.style.transform = `translate(calc(-50% + ${spring.x[index]}px), calc(-50% + ${spring.y[index]}px)) scale(${projected.scale})`;
  el.style.opacity = projected.opacity.toFixed(3);
  el.style.zIndex = String(rank[index]);
}

function updateGlow(glowEl: HTMLDivElement | null, glowPos: Point, target: Point) {
  glowPos.x += (target.x - glowPos.x) * GLOW_LERP;
  glowPos.y += (target.y - glowPos.y) * GLOW_LERP;
  if (glowEl) {
    glowEl.style.transform = `translate(calc(-50% + ${glowPos.x}px), calc(-50% + ${glowPos.y}px))`;
  }
}

function updateTooltip(
  tooltipEl: HTMLDivElement | null,
  hoverIndex: number,
  spring: SpringState,
  dragging: boolean
) {
  if (!tooltipEl) return;

  if (hoverIndex >= 0 && !dragging) {
    tooltipEl.style.opacity = "1";
    tooltipEl.style.transform = `translate(calc(-50% + ${spring.x[hoverIndex]}px), calc(-50% + ${spring.y[hoverIndex] - 56}px))`;
  } else {
    tooltipEl.style.opacity = "0";
  }
}

function updateCategory(
  rotated: Vec3[],
  hoverIndex: number,
  prevCatRef: React.MutableRefObject<number>,
  callbackRef: React.MutableRefObject<(index: number) => void>
) {
  if (hoverIndex < 0) {
    const front = getFrontCategory(rotated);
    if (front !== prevCatRef.current) {
      prevCatRef.current = front;
      callbackRef.current(front);
    }
  }
}
