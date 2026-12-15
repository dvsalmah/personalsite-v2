import type { Vec3 } from "../types";
import { ALL_SKILLS, SKILL_CATEGORIES } from "@/lib/data/skills.config";

export const CATEGORY_INDICES = SKILL_CATEGORIES.map((_, ci) =>
  ALL_SKILLS.reduce<number[]>((acc, s, i) => {
    if ((s.categoryIndex ?? 0) === ci) acc.push(i);
    return acc;
  }, []),
);

export function getFrontCategory(rotated: Vec3[]): number {
  const catZ = CATEGORY_INDICES.map((indices) => {
    const sum = indices.reduce((acc, i) => acc + rotated[i][2], 0);
    return sum / (indices.length || 1);
  });
  return catZ.indexOf(Math.max(...catZ));
}
