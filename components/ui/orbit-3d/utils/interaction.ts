import type { Point } from "../types";

export function toLocal(
  el: HTMLElement | null,
  clientX: number,
  clientY: number
): Point {
  if (!el) return { x: 0, y: 0 };
  const rect = el.getBoundingClientRect();
  return {
    x: clientX - rect.left - rect.width / 2,
    y: clientY - rect.top - rect.height / 2,
  };
}
