"use client";

import { useEffect, useRef } from "react";
import { Dot } from "lucide-react";

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const cursor = cursorRef.current;
    const frame = frameRef.current;
    if (!cursor || !frame) return;

    let mouseX = -100;
    let mouseY = -100;
    let curX = -100;
    let curY = -100;
    let isVisible = false;
    let isHovering = false;
    let isPressed = false;
    let rafId = 0;

    const updateVisual = () => {
      const scale = isPressed ? 0.78 : isHovering ? 1.55 : 1;
      frame.style.transform = `translate(-50%, -50%) scale(${scale}) rotate(${isHovering ? 45 : 0}deg)`;
    };

    const onMove = (e: PointerEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!isVisible) {
        curX = mouseX;
        curY = mouseY;
        isVisible = true;
        cursor.style.opacity = "1";
      }

      const target = e.target instanceof Element
        ? e.target.closest("a, button, [role='button'], [data-cursor]")
        : null;
      const nextHover = Boolean(target);

      if (nextHover !== isHovering) {
        isHovering = nextHover;
        updateVisual();
      }
    };

    const onDown = () => {
      isPressed = true;
      updateVisual();
    };

    const onUp = () => {
      isPressed = false;
      updateVisual();
    };

    const onLeave = () => {
      isVisible = false;
      cursor.style.opacity = "0";
    };

    const tick = () => {
      curX += (mouseX - curX) * 0.18;
      curY += (mouseY - curY) * 0.18;

      cursor.style.transform = `translate3d(${curX}px, ${curY}px, 0)`;
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[99998] opacity-0 transition-opacity duration-200 will-change-transform hidden lg:block"
    >
      <Dot
        className="absolute h-15 w-15 text-primary transition-transform duration-150"
        style={{ transform: "translate(-50%, -50%)" }}
      />
      <div
        ref={frameRef}
        className="absolute h-7 w-7 transition-transform duration-200 ease-out"
        style={{ transform: "translate(-50%, -50%)" }}
      >
        <span className="absolute left-0 top-0 h-2 w-2 border-l border-t border-white/60" />
        <span className="absolute right-0 top-0 h-2 w-2 border-r border-t border-white/60" />
        <span className="absolute bottom-0 left-0 h-2 w-2 border-b border-l border-white/60" />
        <span className="absolute bottom-0 right-0 h-2 w-2 border-b border-r border-white/60" />
      </div>
    </div>
  );
}