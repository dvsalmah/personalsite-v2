"use client";

interface IntroDecorationsProps {
  titleRef: React.RefObject<HTMLSpanElement>;
}

export function IntroDecorations({ titleRef }: IntroDecorationsProps) {
  return (
    <>
      <span className="pointer-events-none absolute left-6 top-6 h-3 w-3 border-l border-t border-muted/40 sm:left-10 sm:top-10" />
      <span className="pointer-events-none absolute right-6 top-6 h-3 w-3 border-r border-t border-muted/40 sm:right-10 sm:top-10" />
      <span className="pointer-events-none absolute bottom-6 left-6 h-3 w-3 border-b border-l border-muted/40 sm:bottom-10 sm:left-10" />
      <span className="pointer-events-none absolute bottom-6 right-6 h-3 w-3 border-b border-r border-muted/40 sm:bottom-10 sm:right-10" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.14]"
        style={{
          backgroundImage: "radial-gradient(var(--muted) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />
    </>
  );
}
