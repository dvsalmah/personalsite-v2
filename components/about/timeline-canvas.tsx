"use client";

import { useEffect, useRef } from "react";
import {
  createHaloParticles,
  createSprayDots,
  drawBranchNode,
  drawHeroHalo,
  drawSpine,
  drawStarFlare,
  type HaloParticle,
} from "./timeline-particles";

interface TimelineCanvasProps {
  nodeCount: number;
}

export function TimelineCanvas({ nodeCount }: TimelineCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const sprayDots = createSprayDots(190);
    let w = 0;
    let h = 0;
    let rafId = 0;
    let mountProgress = 0;
    let smoothScrollY = 0;
    let halo: HaloParticle[] = [];

    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w;
      canvas.height = h;
      halo = createHaloParticles(w < 1024 ? 160 : 260, w, h);
    };

    resize();
    window.addEventListener("resize", resize);

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      mountProgress = Math.min(1, mountProgress + 0.024);
      const mountEase = 1 - Math.pow(1 - mountProgress, 3);
      smoothScrollY += (window.scrollY - smoothScrollY) * 0.14;

      const isDesktop = w >= 1024;
      const isTablet = w >= 768 && w < 1024;
      const spineX = isDesktop ? w * 0.5 : isTablet ? 44 : 24;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - h);
      const scrollRatio = Math.min(1, Math.max(0, smoothScrollY / maxScroll));

      const heroRect = document.querySelector<HTMLElement>("[data-about-hero]")?.getBoundingClientRect();
      const heroCenterX = heroRect ? heroRect.left + heroRect.width * 0.5 : isDesktop ? w * 0.5 : 120;
      const heroCenterY = heroRect ? heroRect.top + heroRect.height * 0.5 : h * 0.48;

      drawHeroHalo(ctx, halo, heroCenterX, heroCenterY, mountEase, Math.max(0, 1 - scrollRatio * 4.2));

      const nodes = document.querySelectorAll<HTMLElement>("[data-timeline-node]");
      const lastNodeRect = nodes[nodes.length - 1]?.getBoundingClientRect();
      const maxHeadY = lastNodeRect ? lastNodeRect.top + 18 : h * 0.56;

      const endSweep = Math.max(0, (scrollRatio - 0.85) / 0.15);
      const endSweepEase = endSweep * endSweep * (3 - 2 * endSweep);
      const activeHeadY = Math.min(h * (0.48 + scrollRatio * 0.08 + endSweepEase * 0.44), maxHeadY);

      drawSpine(ctx, spineX, Math.max(0, heroCenterY + 26), Math.min(h, maxHeadY), activeHeadY, smoothScrollY);
      if (scrollRatio > 0.008) drawStarFlare(ctx, spineX, activeHeadY);

      nodes.forEach((el, idx) =>
        drawBranchNode(ctx, el, idx, spineX, activeHeadY, h, isDesktop, isTablet, sprayDots)
      );

      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, [nodeCount]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
    />
  );
}