"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface PixelParticle {
  ox: number;
  oy: number;
  or: number;
  og: number;
  ob: number;
  tx: number;
  ty: number;
  tr: number;
  tg: number;
  tb: number;
  vx: number;
  vy: number;
  size: number;
  phase: number;
  delay: number;
}

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace("#", "").trim();
  const full = clean.length === 3 ? clean.split("").map((c) => c + c).join("") : clean;
  const num = parseInt(full, 16);
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

export function ContactParticles() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const progressRef = useRef(0);
  const particlesRef = useRef<PixelParticle[]>([]);
  const mouseRef = useRef({ x: -1000, y: -1000, active: false });
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const styles = getComputedStyle(document.documentElement);
    const paletteRgb: [number, number, number][] = [
      hexToRgb(styles.getPropertyValue("--text") || "#f8fafc"),
      hexToRgb(styles.getPropertyValue("--text") || "#f8fafc"),
      hexToRgb(styles.getPropertyValue("--primary") || "#F1A7C6"),
      hexToRgb(styles.getPropertyValue("--secondary") || "#c084fc"),
      hexToRgb(styles.getPropertyValue("--muted") || "#94a3b8"),
    ];

    let w = window.innerWidth;
    let h = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const buildFromCard = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      const isMobile = w < 640;
      dpr = isMobile ? 1 : Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const cardEl = document.querySelector("[data-project-card]") as HTMLElement | null;
      const imgEl = cardEl?.querySelector("img") as HTMLImageElement | null;
      const rect = cardEl?.getBoundingClientRect();

      const cardX = rect ? rect.left : w * 0.5 - Math.min(560, w * 0.45) * 0.5;
      const cardY = rect ? rect.top : h * 0.5 - (Math.min(560, w * 0.45) * 10) / 32;
      const cardW = rect && rect.width > 0 ? rect.width : Math.min(560, w * 0.45);
      const cardH = rect && rect.height > 0 ? rect.height : cardW * (10 / 16);

      const cols = isMobile ? 22 : 56;
      const rows = Math.round(cols * (cardH / cardW));
      let sampled: Uint8ClampedArray | null = null;

      if (imgEl && imgEl.complete && imgEl.naturalWidth > 0) {
        try {
          const off = document.createElement("canvas");
          off.width = cols;
          off.height = rows;
          const offCtx = off.getContext("2d");
          if (offCtx) {
            offCtx.drawImage(imgEl, 0, 0, cols, rows);
            sampled = offCtx.getImageData(0, 0, cols, rows).data;
          }
        } catch {
          sampled = null;
        }
      }
      const stepX = cardW / cols;
      const stepY = cardH / rows;

      const list: PixelParticle[] = [];
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          if (Math.random() < (isMobile ? 0.35 : 0.15)) continue;

          const jitterX = (Math.random() - 0.5) * stepX * 2.2;
          const jitterY = (Math.random() - 0.5) * stepY * 2.2;

          const ox = cardX + ((c + 0.5) / cols) * cardW + jitterX;
          const oy = cardY + ((r + 0.5) / rows) * cardH + jitterY;

          let or = 248, og = 250, ob = 252;
          if (sampled) {
            const idx = (r * cols + c) * 4;
            or = sampled[idx];
            og = sampled[idx + 1];
            ob = sampled[idx + 2];
          } else {
            const fb = paletteRgb[Math.floor(Math.random() * paletteRgb.length)];
            [or, og, ob] = fb;
          }

          const [tr, tg, tb] = paletteRgb[Math.floor(Math.random() * paletteRgb.length)];

          const nx = c / cols - 0.5;
          const ny = r / rows - 0.5;
          const distFromCenter = Math.hypot(nx, ny);

          list.push({
            ox,
            oy,
            or,
            og,
            ob,
            tx: Math.random() * w,
            ty: Math.random() * h,
            tr,
            tg,
            tb,
            vx: (Math.random() - 0.5) * 0.16,
            vy: (Math.random() - 0.5) * 0.16,
            size: Math.random() < 0.15 ? Math.random() * 2.6 + 1.4 : Math.random() * 1.4 + 0.8,
            phase: Math.random() * Math.PI * 2,
    delay: Math.max(0, 0.1 - distFromCenter * 0.15) + Math.random() * 0.05,
          });
        }
      }


      particlesRef.current = list;
    };

    let built = false;
    const ensureBuilt = () => {
      if (!built) {
        built = true;
        buildFromCard();
      }
    };
    const onResize = () => {
      if (built) buildFromCard();
    };
    window.addEventListener("resize", onResize);

    const onMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY, active: true };
    };
    const onMouseLeave = () => {
      mouseRef.current.active = false;
    };

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseleave", onMouseLeave);

    const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);
    let isVisible = false;

    const shouldRun = () => isVisible && !document.hidden && progressRef.current > 0.004;

    const startRaf = () => {
      if (rafRef.current === null && shouldRun()) {
        rafRef.current = requestAnimationFrame(draw);
      }
    };

    const stopRaf = () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };

    const contactEl = document.getElementById("contact");
    const st = contactEl
      ? ScrollTrigger.create({
          trigger: contactEl,
          start: "top bottom",
          end: "top 10%",
          scrub: 0.2,
          onEnter: () => {
            ensureBuilt();
            startRaf();
          },
          onUpdate: (self) => {
            progressRef.current = self.progress;
            if (self.progress > 0.004) {
              startRaf();
            } else {
              ctx.clearRect(0, 0, w, h);
              stopRaf();
            }
          },
        })
      : null;

    const draw = () => {
      rafRef.current = null;
      if (!shouldRun()) {
        ctx.clearRect(0, 0, w, h);
        return;
      }

      ctx.clearRect(0, 0, w, h);
      const raw = progressRef.current;

      const particles = particlesRef.current;
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const local = Math.max(0, Math.min(1, (raw - p.delay) / (1 - p.delay)));
        const t = easeOutCubic(local);

        p.phase += 0.015;
        p.tx += p.vx;
        p.ty += p.vy;

        if (mouseRef.current.active && raw > 0.65) {
          const dx = p.tx - mouseRef.current.x;
          const dy = p.ty - mouseRef.current.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 110 && dist > 0) {
            const force = (1 - dist / 110) * 0.65;
            p.tx += (dx / dist) * force;
            p.ty += (dy / dist) * force;
          }
        }

        if (p.tx < -10) p.tx = w + 10;
        if (p.tx > w + 10) p.tx = -10;
        if (p.ty < -10) p.ty = h + 10;
        if (p.ty > h + 10) p.ty = -10;

        const x = p.ox + (p.tx - p.ox) * t;
        const y = p.oy + (p.ty - p.oy) * t;
        const r = Math.round(p.or + (p.tr - p.or) * t);
        const g = Math.round(p.og + (p.tg - p.og) * t);
        const b = Math.round(p.ob + (p.tb - p.ob) * t);

        const twinkle = raw > 0.5 ? 0.5 + 0.5 * Math.sin(p.phase) : 1;
        const size = p.size * (1 - t * 0.35);

        ctx.beginPath();
        ctx.arc(x, y, Math.max(0.5, size), 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${r},${g},${b},${twinkle.toFixed(3)})`;
        ctx.fill();
      }

      startRaf();
    };

    const observer = contactEl
      ? new IntersectionObserver(
          ([entry]) => {
            isVisible = entry.isIntersecting;
            if (isVisible) {
              ensureBuilt();
              startRaf();
            } else {
              stopRaf();
            }
          },
          { rootMargin: "300px", threshold: 0 }
        )
      : null;

    if (contactEl && observer) {
      observer.observe(contactEl);
    }

    const onVisibilityChange = () => {
      if (document.hidden) stopRaf();
      else startRaf();
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      stopRaf();
      observer?.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
      st?.kill();
      window.removeEventListener("resize", onResize);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseleave", onMouseLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[5] h-full w-full"
    />
  );
}
