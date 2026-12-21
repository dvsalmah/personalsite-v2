"use client";

import { useEffect } from "react";
import { initSectionTransitions, cleanupSectionTransitions } from "@/lib/transitions";

export function TransitionController() {
  useEffect(() => {
    const controller = initSectionTransitions();

    return () => {
      cleanupSectionTransitions();
    };
  }, []);

  return null;
}
