import type { Vec3, ProjectedPoint } from "../types";
import { FOV } from "../constants";

export function fibonacciSphere(n: number, R: number): Vec3[] {
  const goldenRatio = (1 + Math.sqrt(5)) / 2;
  return Array.from({ length: n }, (_, i) => {
    const theta = Math.acos(1 - (2 * (i + 0.5)) / n);
    const phi = (2 * Math.PI * i) / goldenRatio;
    return [
      Math.sin(theta) * Math.cos(phi) * R,
      Math.cos(theta) * R,
      Math.sin(theta) * Math.sin(phi) * R,
    ];
  });
}

export function rotateY(pts: Vec3[], theta: number): Vec3[] {
  const cos = Math.cos(theta);
  const sin = Math.sin(theta);
  return pts.map(([x, y, z]) => [
    x * cos - z * sin,
    y,
    x * sin + z * cos,
  ]);
}

export function project(x: number, y: number, z: number, r: number): ProjectedPoint {
  const f = FOV / (FOV + z + r * 0.5);
  const scale = f * 0.9 + 0.1;
  const opacity = Math.max(0.08, ((z + r) / (2 * r)) * 0.85 + 0.15);
  return { sx: x * f, sy: y * f, scale, opacity };
}
