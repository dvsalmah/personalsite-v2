"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const COUNT = 1000;
const MOBILE_COUNT = 220;
const TWINKLE = 0.009;
const FOV = 700;
const ICON_SAMPLE_SIZE = 64;

interface Particle {
  // Initial Hero formation 
  startX: number;
  startY: number;
  r: number;
  alpha: number;
  alphaDir: number;
  speed: number;

  // 3D Planetary Orbit parameters
  orbitRx: number;
  orbitRz: number;
  orbitTilt: number;
  orbitPhase: number;
  orbitSpeed: number;

  // Target SVG silhouette reference in Skills
  targetNodeIdx: number;
  targetNx: number;
  targetNy: number;
  targetX: number;
  targetY: number;
}

function buildParticles(W: number, H: number): Particle[] {
  const isMobile = W <= 768;
  const n = isMobile ? MOBILE_COUNT : COUNT;

  return Array.from({ length: n }, (_, i) => {
    const ambient = i < n * 0.25;
    const startX = ambient
      ? Math.random() * W
      : W - Math.pow(Math.random(), 2.2) * W * 0.85 + (Math.random() - 0.5) * W * 0.18;
    const startY = ambient
      ? Math.random() * H
      : H - Math.pow(Math.random(), 2.2) * H * 0.85 + (Math.random() - 0.5) * H * 0.18;

    const orbitRx = (isMobile ? 0.3 : 0.22) * W + Math.random() * (W * 0.26);
    const orbitRz = (isMobile ? 240 : 320) + Math.random() * (isMobile ? 140 : 240);

    return {
      startX,
      startY,
      r: ambient ? Math.random() * 0.45 + 0.15 : Math.random() * 0.8 + 0.3,
      alpha: Math.random() * 0.75 + 0.25,
      alphaDir: Math.random() > 0.5 ? 1 : -1,
      speed: TWINKLE * (Math.random() * 0.9 + 0.4),

      orbitRx,
      orbitRz,
      orbitTilt: (Math.random() - 0.5) * 0.65,
      orbitPhase: Math.random() * Math.PI * 2,
      orbitSpeed: 0.75 + Math.random() * 0.75,

      targetNodeIdx: -1,
      targetNx: 0.5,
      targetNy: 0.5,
      targetX: W / 2,
      targetY: H / 2,
    };
  });
}

function sampleSvgPoints(svg: SVGElement, size: number): Promise<Array<[number, number]>> {
  return new Promise((resolve) => {
    const clone = svg.cloneNode(true) as SVGElement;
    clone.setAttribute("width", String(size));
    clone.setAttribute("height", String(size));
    clone.style.color = "#ffffff";

    const xml = new XMLSerializer().serializeToString(clone);
    const url = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(xml)}`;
    const img = new Image();

    img.onload = () => {
      const offscreen = document.createElement("canvas");
      offscreen.width = size;
      offscreen.height = size;
      const octx = offscreen.getContext("2d");
      if (!octx) return resolve([]);

      octx.drawImage(img, 0, 0, size, size);
      const { data } = octx.getImageData(0, 0, size, size);
      const pts: Array<[number, number]> = [];

      for (let y = 0; y < size; y++) {
        for (let x = 0; x < size; x++) {
          if (data[(y * size + x) * 4 + 3] > 64) {
            pts.push([x / size, y / size]);
          }
        }
      }
      resolve(pts);
    };

    img.onerror = () => resolve([]);
    img.src = url;
  });
}

async function assignIconSilhouetteTargets(
  particles: Particle[]
): Promise<HTMLElement[]> {
  const nodes = Array.from(document.querySelectorAll<HTMLElement>("[data-skill-node]"));
  if (nodes.length === 0) return [];

  const iconTargets = await Promise.all(
    nodes.map(async (el) => {
      const svg = el.querySelector("svg");
      const pts = svg ? await sampleSvgPoints(svg, ICON_SAMPLE_SIZE) : [];
      return pts;
    })
  );

  particles.forEach((p, i) => {
    const nodeIdx = i % nodes.length;
    const pts = iconTargets[nodeIdx];
    p.targetNodeIdx = nodeIdx;
    if (pts.length > 0) {
      const [nx, ny] = pts[Math.floor(Math.random() * pts.length)];
      p.targetNx = nx;
      p.targetNy = ny;
    } else {
      p.targetNx = 0.5 + (Math.random() - 0.5) * 0.2;
      p.targetNy = 0.5 + (Math.random() - 0.5) * 0.2;
    }
  });

  return nodes;
}

function smoothstep(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  return c * c * (3 - 2 * c);
}

export default function StarField() {
  const backCanvasRef = useRef<HTMLCanvasElement>(null);
  const frontCanvasRef = useRef<HTMLCanvasElement>(null);
  const dustRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const skillNodesRef = useRef<HTMLElement[]>([]);
  const progressRef = useRef(0);
  const targetsReadyRef = useRef(false);
  const resumeRafRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    const backCanvas = backCanvasRef.current;
    const frontCanvas = frontCanvasRef.current;
    if (!backCanvas || !frontCanvas) return;

    const backCtx = backCanvas.getContext("2d");
    const frontCtx = frontCanvas.getContext("2d");
    if (!backCtx || !frontCtx) return;

    let W = 0;
    let H = 0;
    let homeVisible = true;
    let skillsVisible = false;
    let frontDirty = false;
    let lastDrawTime = 0;

    const resize = () => {
      W = window.innerWidth;
      H = window.innerHeight;
      backCanvas.width = W;
      backCanvas.height = H;
      frontCanvas.width = W;
      frontCanvas.height = H;
      frontDirty = false;
      particlesRef.current = buildParticles(W, H);
      targetsReadyRef.current = false;
    };

    resize();
    window.addEventListener("resize", resize);

    const shouldRun = () =>
      !document.hidden &&
      (homeVisible || skillsVisible) &&
      progressRef.current < 0.999;

    const scheduleNext = () => {
      if (rafRef.current === null && shouldRun()) {
        rafRef.current = requestAnimationFrame(draw);
      }
    };

    resumeRafRef.current = scheduleNext;

    const draw = (now: number) => {
      rafRef.current = null;
      if (!shouldRun()) {
        if (progressRef.current >= 0.999) {
          backCtx.clearRect(0, 0, W, H);
          if (frontDirty) {
            frontCtx.clearRect(0, 0, W, H);
            frontDirty = false;
          }
        }
        return;
      }

      const prog = progressRef.current;

      // Throttle gentle idle twinkle on mobile to ~30fps when not scrolling
      if (W <= 768 && prog <= 0.001 && now - lastDrawTime < 32) {
        scheduleNext();
        return;
      }
      lastDrawTime = now;

      backCtx.clearRect(0, 0, W, H);
      backCtx.fillStyle = "#ffffff";

      if (frontDirty) {
        frontCtx.clearRect(0, 0, W, H);
        frontDirty = false;
      }

      const particles = particlesRef.current;

      // Fast path when at top of page (no scroll orbital math needed)
      if (prog <= 0.001) {
        const BUCKETS = 8;
        const buckets: Particle[][] = Array.from({ length: BUCKETS }, () => []);
        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          p.alpha += p.speed * p.alphaDir;
          if (p.alpha >= 1) { p.alpha = 1; p.alphaDir = -1; }
          if (p.alpha <= 0.2) { p.alpha = 0.2; p.alphaDir = 1; }
          const b = Math.min(BUCKETS - 1, Math.max(0, Math.floor(((p.alpha - 0.2) / 0.8) * BUCKETS)));
          buckets[b].push(p);
        }
        for (let b = 0; b < BUCKETS; b++) {
          const list = buckets[b];
          if (list.length === 0) continue;
          backCtx.globalAlpha = 0.2 + ((b + 0.5) / BUCKETS) * 0.8;
          for (let j = 0; j < list.length; j++) {
            const p = list[j];
            const d = p.r * 2;
            backCtx.fillRect(p.startX - p.r, p.startY - p.r, d, d);
          }
        }
        backCtx.globalAlpha = 1;
        scheduleNext();
        return;
      }

      frontCtx.fillStyle = "#ffffff";
      const centerX = W * 0.5;
      const centerY = H * 0.48;

      const liveRects =
        prog >= 0.5 && skillNodesRef.current.length > 0
          ? skillNodesRef.current.map((el) => el.getBoundingClientRect())
          : null;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (liveRects && p.targetNodeIdx >= 0) {
          const rect = liveRects[p.targetNodeIdx];
          const dx = rect.left + p.targetNx * rect.width;
          const dy = rect.top + p.targetNy * rect.height;
          p.targetX += (dx - p.targetX) * 0.25;
          p.targetY += (dy - p.targetY) * 0.25;
        }

        p.alpha += p.speed * p.alphaDir;
        if (p.alpha >= 1) { p.alpha = 1; p.alphaDir = -1; }
        if (p.alpha <= 0.2) { p.alpha = 0.2; p.alphaDir = 1; }

        // 3D planetary orbital position around Hero
        const angle = p.orbitPhase + prog * Math.PI * 2.5 * p.orbitSpeed;
        const lx = Math.cos(angle) * p.orbitRx;
        const lz = Math.sin(angle) * p.orbitRz;
        const oy = lz * Math.sin(p.orbitTilt);
        const oz = lz * Math.cos(p.orbitTilt); // +oz = foreground, -oz = behind Hero

        const perspective = FOV / Math.max(120, FOV - oz);
        const orbitX = centerX + lx * perspective;
        const orbitY = centerY + oy * perspective;

        // Precompute 3D depth scale & alpha so transitions remain continuous
        const depthNorm = oz / p.orbitRz; // -1 (back) to +1 (front)
        const orbitScale = Math.max(0.4, 1 + depthNorm * 0.45);
        const orbitAlpha = Math.max(0.2, Math.min(1, 0.72 + depthNorm * 0.38));

        let x: number;
        let y: number;
        let r: number;
        let a: number;
        let isForeground = false;

        if (prog < 0.52) {
          const enter = smoothstep(prog / 0.18);
          x = p.startX + (orbitX - p.startX) * enter;
          y = p.startY + (orbitY - p.startY) * enter;

          r = p.r * (1 + (orbitScale - 1) * enter);
          a = p.alpha * (1 + (orbitAlpha - 1) * enter);
          isForeground = oz >= 0 && enter > 0.2;
        } else if (prog < 0.80) {
          const delay = (p.orbitPhase / (Math.PI * 2)) * 0.06;
          const raw = Math.min(1, Math.max(0, (prog - 0.52 - delay) / 0.22));
          const t = raw < 0.5 ? 4 * raw * raw * raw : 1 - Math.pow(-2 * raw + 2, 3) / 2;

          x = orbitX + (p.targetX - orbitX) * t;
          y = orbitY + (p.targetY - orbitY) * t;

          r = p.r * (orbitScale + (0.85 - orbitScale) * t);
          a = p.alpha * orbitAlpha * (1 - t) + 0.95 * t;

          isForeground = oz >= 0 || t > 0.35;
        } else if (prog < 0.90) {
          x = p.targetX;
          y = p.targetY;
          r = Math.max(p.r, 1.2);
          a = 0.95;
          isForeground = true;
        } else {
          const t = smoothstep((prog - 0.90) / 0.10);
          x = p.targetX;
          y = p.targetY;
          r = Math.max(p.r, 1.2);
          a = 0.95 * (1 - t);
          isForeground = true;
        }

        if (a > 0.01 && r > 0.04) {
          const targetCtx = isForeground ? frontCtx : backCtx;
          if (isForeground) frontDirty = true;
          targetCtx.globalAlpha = a;
          if (r <= 1.25) {
            const d = r * 2;
            targetCtx.fillRect(x - r, y - r, d, d);
          } else {
            targetCtx.beginPath();
            targetCtx.arc(x, y, r, 0, Math.PI * 2);
            targetCtx.fill();
          }
        }
      }

      backCtx.globalAlpha = 1;
      frontCtx.globalAlpha = 1;
      scheduleNext();
    };

    const homeEl = document.getElementById("home");
    const skillsEl = document.getElementById("skills");
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.target === homeEl) homeVisible = entry.isIntersecting;
          if (entry.target === skillsEl) skillsVisible = entry.isIntersecting;
        }
        if (shouldRun()) {
          scheduleNext();
        } else if (rafRef.current !== null) {
          cancelAnimationFrame(rafRef.current);
          rafRef.current = null;
        }
      },
      { threshold: 0 }
    );
    if (homeEl) observer.observe(homeEl);
    if (skillsEl) observer.observe(skillsEl);

    const onVisibilityChange = () => {
      if (shouldRun()) {
        scheduleNext();
      } else if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    // Render 1 static frame immediately, then start twinkle loop after hydration settles
    backCtx.fillStyle = "#ffffff";
    for (let i = 0; i < particlesRef.current.length; i++) {
      const p = particlesRef.current[i];
      backCtx.globalAlpha = p.alpha;
      const d = p.r * 2;
      backCtx.fillRect(p.startX - p.r, p.startY - p.r, d, d);
    }
    backCtx.globalAlpha = 1;

    const startTimer = window.setTimeout(() => {
      scheduleNext();
    }, 200);

    return () => {
      window.clearTimeout(startTimer);
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
      resumeRafRef.current = null;
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
      window.removeEventListener("resize", resize);
    };
  }, []);

    useEffect(() => {
    const home = document.getElementById("home");
    const skills = document.getElementById("skills");
    if (!home || !skills) return;

    const setIconOpacity = (t: number) => {
      for (const el of skillNodesRef.current) {
        const svg = el.querySelector("svg") as SVGElement | null;
        if (svg) svg.style.opacity = String(t);
      }
    };

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: home,
        start: "top top",
        endTrigger: skills,
        end: "top 10%",
        scrub: 1,

        onUpdate(self) {
          const p = self.progress;

          document.documentElement.dataset.orbitFrozen =
            p > 0.35 && p < 0.9 ? "true" : "false";

          if (!targetsReadyRef.current && p > 0.35) {
            targetsReadyRef.current = true;
            void assignIconSilhouetteTargets(particlesRef.current).then((nodes) => {
              skillNodesRef.current = nodes;
              setIconOpacity(0);
            });
          }
          progressRef.current = p;
          if (p < 0.999) {
            resumeRafRef.current?.();
          } else {
            const bc = backCanvasRef.current;
            const fc = frontCanvasRef.current;
            bc?.getContext("2d")?.clearRect(0, 0, bc.width, bc.height);
            fc?.getContext("2d")?.clearRect(0, 0, fc.width, fc.height);
          }

          setIconOpacity(p < 0.9 ? 0 : smoothstep((p - 0.9) / 0.1));

          const dust = dustRef.current;
          if (dust) {
            gsap.set(dust, {
              x: `${-p * 30}vw`,
              y: `${-p * 30}vh`,
              scale: 1 + p * 2,
              opacity: p < 0.88 ? 0.6 + p * 0.4 : 1 - (p - 0.88) / 0.12,
            });
          }
        },

        onLeaveBack() {
          progressRef.current = 0;
          targetsReadyRef.current = false;
          setIconOpacity(1);
          document.documentElement.dataset.orbitFrozen = "false";
          resumeRafRef.current?.();
        },
      });
    });

    return () => {
      setIconOpacity(1);
      document.documentElement.dataset.orbitFrozen = "false";
      ctx.revert();
    };
  }, []);

  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(circle_at_50%_50%,rgba(15,23,42,0.6),rgba(2,6,23,1))]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-10 opacity-[0.05] mix-blend-overlay"
      />
      <div
        ref={dustRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-[80%] left-[80%] -translate-x-1/2 -translate-y-1/2 z-[1] h-[85vh] w-[85vw] rounded-full bg-[radial-gradient(ellipse_closest-side,rgba(59,130,246,0.14)_0%,rgba(59,130,246,0.05)_45%,transparent_100%)] will-change-transform"
      />
      <canvas
        ref={backCanvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[2] h-full w-full"
      />
      <canvas
        ref={frontCanvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[30] h-full w-full"
      />
    </>
  );
}
