"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Sparkles } from "lucide-react";

const LOST_MESSAGES = [
  "Oops, that star drifted out of orbit.",
  "Nice catch! Still not the page you wanted, though.",
  "Another stray star safely rescued.",
  "You're officially a cosmic lifeguard now.",
  "Okay, you're just vibing in deep space at this point.",
];

export default function NotFound() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: -1000, y: -1000, active: false });
  const [rescued, setRescued] = useState(0);
  const [toast, setToast] = useState<string | null>(null);
  const [starPos, setStarPos] = useState({ x: 68, y: 34 });
  const [eyeOffset, setEyeOffset] = useState({ x: 0, y: 0 });
  const starBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const styles = getComputedStyle(document.documentElement);
    const colorText = styles.getPropertyValue("--text").trim() || "#f8fafc";
    const colorPrimary = styles.getPropertyValue("--primary").trim() || "#F1A7C6";
    const colorSecondary = styles.getPropertyValue("--secondary").trim() || "#c084fc";
    const colorMuted = styles.getPropertyValue("--muted").trim() || "#94a3b8";

    let w = 0;
    let h = 0;
    let dpr = 1;
    let rafId = 0;

    interface Star {
      x: number;
      y: number;
      vx: number;
      vy: number;
      r: number;
      alpha: number;
      phase: number;
      color: string;
    }

    let stars: Star[] = [];

    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = w < 640 ? 300 : 1000;
      const palette = [colorText, colorText, colorPrimary, colorSecondary, colorMuted];
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.18,
        vy: (Math.random() - 0.5) * 0.18,
        r: Math.random() * 1.8 + 0.4,
        alpha: Math.random() * 0.75 + 0.25,
        phase: Math.random() * Math.PI * 2,
        color: palette[Math.floor(Math.random() * palette.length)],
      }));
    };

    resize();
    window.addEventListener("resize", resize);

    const draw = () => {
      ctx.clearRect(0, 0, w, h);

      if (mouseRef.current.active) {
        const g = ctx.createRadialGradient(
          mouseRef.current.x,
          mouseRef.current.y,
          0,
          mouseRef.current.x,
          mouseRef.current.y,
          240
        );
        g.addColorStop(0, "rgba(241, 167, 198, 0.09)");
        g.addColorStop(0.5, "rgba(192, 132, 252, 0.04)");
        g.addColorStop(1, "rgba(5, 9, 20, 0)");
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
      }

      for (const s of stars) {
        s.phase += 0.015;
        s.x += s.vx;
        s.y += s.vy;

        if (mouseRef.current.active) {
          const dx = s.x - mouseRef.current.x;
          const dy = s.y - mouseRef.current.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 110 && dist > 0) {
            const force = (1 - dist / 110) * 0.65;
            s.x += (dx / dist) * force;
            s.y += (dy / dist) * force;
          }
        }

        if (s.x < -10) s.x = w + 10;
        if (s.x > w + 10) s.x = -10;
        if (s.y < -10) s.y = h + 10;
        if (s.y > h + 10) s.y = -10;

        const twinkle = 0.45 + 0.55 * Math.sin(s.phase);
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = s.color;
        ctx.globalAlpha = s.alpha * twinkle;
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    mouseRef.current = { x: e.clientX, y: e.clientY, active: true };

    if (starBtnRef.current) {
      const rect = starBtnRef.current.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const angle = Math.atan2(e.clientY - cy, e.clientX - cx);
      const maxOffset = 3.2;
      setEyeOffset({
        x: Math.cos(angle) * maxOffset,
        y: Math.sin(angle) * maxOffset,
      });
    }
  };

  const handleRescueStar = () => {
    const nextCount = rescued + 1;
    setRescued(nextCount);
    setToast(LOST_MESSAGES[Math.min(nextCount - 1, LOST_MESSAGES.length - 1)]);

    const nextX = 14 + Math.random() * 72;
    const nextY = 18 + Math.random() * 58;
    setStarPos({ x: nextX, y: nextY });
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={() => {
        mouseRef.current.active = false;
        setEyeOffset({ x: 0, y: 0 });
      }}
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-background px-6 text-text selection:bg-primary/30"
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 h-full w-full"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed -top-32 left-1/2 z-0 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-secondary/10 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed -bottom-32 right-1/4 z-0 h-[380px] w-[380px] rounded-full bg-primary/10 blur-[120px]"
      />
      <AnimatePresence>
        {rescued > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="fixed top-6 right-6 z-20 flex items-center gap-2 rounded-full border border-border/80 bg-surface/80 px-3.5 py-1.5 text-xs font-medium text-text backdrop-blur-md"
          >
            <Sparkles className="h-3.5 w-3.5 text-primary" />
            <span>
              {rescued} {rescued === 1 ? "star" : "stars"} rescued
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        ref={starBtnRef}
        type="button"
        onClick={handleRescueStar}
        aria-label="Catch the stray star"
        animate={{
          left: `${starPos.x}%`,
          top: `${starPos.y}%`,
        }}
        transition={{ type: "spring", stiffness: 120, damping: 16 }}
        whileHover={{ scale: 1.15 }}
        whileTap={{ scale: 0.85, rotate: 20 }}
        className="fixed z-20 -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
      >
        <motion.div
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
          className="relative flex h-12 w-12 items-center justify-center rounded-full border border-primary/40 bg-surface/80 shadow-[0_0_28px_rgba(241,167,198,0.32)] backdrop-blur-md"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -inset-2 rounded-full border border-dashed border-secondary/35 animate-[spin_9s_linear_infinite]"
          />
          <div className="flex items-center gap-2">
            <span
              style={{
                transform: `translate(${eyeOffset.x}px, ${eyeOffset.y}px)`,
              }}
              className="h-2 w-2 rounded-full bg-primary shadow-[0_0_8px_var(--primary)] transition-transform duration-75"
            />
            <span
              style={{
                transform: `translate(${eyeOffset.x}px, ${eyeOffset.y}px)`,
              }}
              className="h-2 w-2 rounded-full bg-primary shadow-[0_0_8px_var(--primary)] transition-transform duration-75"
            />
          </div>
          <span className="absolute bottom-2.5 left-2 h-1 w-1.5 rounded-full bg-primary/40" />
          <span className="absolute bottom-2.5 right-2 h-1 w-1.5 rounded-full bg-primary/40" />
        </motion.div>
        {rescued === 0 && (
          <span className="pointer-events-none mt-2 block whitespace-nowrap text-center text-[10px] tracking-wide text-muted">
            catch me
          </span>
        )}
      </motion.button>

      {/* Main Content */}
      <main className="relative z-10 flex max-w-xl flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-border/80 bg-surface/70 px-3.5 py-1 text-xs font-medium tracking-wide text-muted backdrop-blur-md"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-primary shadow-[0_0_8px_var(--primary)]" />
          Signal Lost · Coordinates 404
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, filter: "blur(10px)", y: 12 }}
          animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="select-none bg-gradient-to-b from-text via-text/90 to-primary/65 bg-clip-text text-[7.5rem] font-semibold leading-none tracking-[-0.06em] text-transparent sm:text-[10rem]"
        >
          404
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mt-4 space-y-2"
        >
          <h2 className="text-lg font-medium tracking-tight text-text sm:text-xl">
            This page drifted off the map.
          </h2>
          <p className="mx-auto max-w-sm text-sm leading-relaxed text-muted">
            {toast ?? "The link might be outdated, or you just discovered an uncharted corner of this portfolio."}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="mt-9 flex flex-wrap items-center justify-center gap-3"
        >
          <Link
            href="/"
            className="group inline-flex items-center gap-2 rounded-sm bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground shadow-[0_0_24px_rgba(241,167,198,0.28)] transition-all hover:scale-[1.03] hover:opacity-90"
          >
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
            Back to Home
          </Link>
        </motion.div>
      </main>
    </div>
  );
}
