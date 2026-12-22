export type Vec3 = [number, number, number];
export type Point = { x: number; y: number };

export interface SphereOrbitProps {
  onCategoryChange: (index: number) => void;
  activeCategory: number;
}

export interface ProjectedPoint {
  sx: number;
  sy: number;
  scale: number;
  opacity: number;
}

export interface DragState {
  index: number;
  pointerId: number;
  startX: number;
  startY: number;
  timer: number | null;
  active: boolean;
}

export interface SpringState {
  x: number[];
  y: number[];
  vx: number[];
  vy: number[];
}
