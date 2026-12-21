"use client";

import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MoveRight } from "lucide-react";
import {
  SECTIONS,
  TOP_LEFT,
  TOP_RIGHT,
  BOTTOM_RIGHT,
  BOTTOM_LEFT,
  type SectionId,
} from "@/lib/data/minimal-chrome.data";
import { useJakartaTime } from "./timezone";
import { DesktopNav } from "./desktop-nav";
import { MobileMenu } from "./mobile-menu";

gsap.registerPlugin(ScrollTrigger);

export default function MinimalChrome() {
  const router = useRouter();
  const [active, setActive] = useState<SectionId>("about");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const time = useJakartaTime();

  useEffect(() => {
    const handleSectionEvent = (e: Event) => {
      const id = (e as CustomEvent<SectionId>).detail;
      if (id) setActive(id);
    };
    window.addEventListener("section-change", handleSectionEvent);

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      SECTIONS.filter(({ id }) => id !== "skills" && id !== "projects").forEach(({ id }) => {
        const el = document.getElementById(id);
        if (!el) return;

        ScrollTrigger.create({
          trigger: el,
          start: "top 60%",
          end: "bottom 40%",
          refreshPriority: -1,
          onEnter: () => setActive(id),
          onEnterBack: () => setActive(id),
        });
      });

      mm.add("(max-width: 1023px)", () => {
        (["skills", "projects"] as const).forEach((id) => {
          const el = document.getElementById(id);
          if (!el) return;

          ScrollTrigger.create({
            trigger: el,
            start: id === "projects" ? "top 89%" : "top 50%",
            end: "bottom 30%",
            onEnter: () => setActive(id),
            onEnterBack: () => setActive(id),
          });
        });
      });
    });

    return () => {
      window.removeEventListener("section-change", handleSectionEvent);
      ctx.revert();
    };
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    if (id === "about") {
      router.push("/about");
      return;
    }

    const isDesktop = window.innerWidth >= 1024;
    const hWrapper = document.querySelector<HTMLElement>("[data-horizontal-wrapper]");
    if (isDesktop && hWrapper && (id === "skills" || id === "projects")) {
      const st = ScrollTrigger.getAll().find((t) => t.trigger === hWrapper);
      if (st) {
        const targetY = id === "skills" ? st.start : st.end;
        window.scrollTo({ top: targetY, behavior: "smooth" });
        return;
      }
    }

    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const isChromeHidden = ["projects", "contact"].includes(active);
    const bottomLeftRef = useRef<HTMLDivElement>(null);
  const bottomRightRef = useRef<HTMLDivElement>(null);

  const chromeTlRef = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    const left = bottomLeftRef.current;
    const right = bottomRightRef.current;
    if (!left || !right) return;
    const mm = gsap.matchMedia();
    mm.add("(max-width: 1023px)", () => {
      const leftDist = left.offsetWidth + 48;
      const rightDist = right.offsetWidth + 48;

      const tl = gsap.timeline({ paused: true });
      tl.to(
        left,
        { x: -leftDist,
          autoAlpha: 0,
          duration: 0.55,
          ease: "power3.inOut",},
        0
      ).to(
        right,
        { x: rightDist,
          autoAlpha: 0,
          duration: 0.55,
          ease: "power3.inOut",},
        0
      );

      chromeTlRef.current = tl;
      if (isChromeHidden) {
        tl.progress(1);
      }
      return () => {
        chromeTlRef.current = null;
      };
    });

    return () => mm.revert();
  }, []);

  // 2. Mainkan maju saat keluar, reverse saat scrollback
  useEffect(() => {
    const tl = chromeTlRef.current;
    if (!tl) return;

    if (isChromeHidden) {
      tl.play();
    } else {
      tl.reverse();
    }
  }, [isChromeHidden]);


    const hiddenState = "lg:opacity-0 lg:invisible lg:pointer-events-none";
  const shownState = "lg:opacity-100 lg:visible lg:pointer-events-auto";
  const bottomBase = "transition-[opacity,visibility] duration-500 ease-in-out";

  const bottomLeftClass = `${bottomBase} ${isChromeHidden ? hiddenState : shownState}`;
  const bottomRightClass = `${bottomBase} ${isChromeHidden ? hiddenState : shownState}`;
  return (
    <div
      aria-label="Site navigation frame"
      className="pointer-events-none fixed inset-0 z-50 p-6 md:p-8 text-xs leading-relaxed tracking-wide text-white/60"
    >
      {/* Top Left*/}
      <div
        className={`pointer-events-auto absolute top-6 left-6 lg:top-12 lg:left-12 z-40 flex-col font-medium text-lg md:text-xl lg:text-lg ${
          mobileMenuOpen ? "hidden lg:flex" : "flex"
        }`}
      >
        <Link
          href="/about"
          className="text-white/90 flex items-center gap-2 group cursor-pointer hover:text-primary transition-colors duration-300"
        >
      {TOP_LEFT.name}
      <MoveRight className="hidden lg:block h-5 w-5 text-white/50 animate-[arrow-sway_1s_ease-in-out_infinite] group-hover:text-primary group-hover:scale-110 transition-all duration-300" />        
      </Link>
        <span className="hidden lg:block text-white/50">{TOP_LEFT.role}</span>
        <div className="hidden lg:flex mt-0.5 items-center gap-2 text-white/40">
          {TOP_LEFT.links.map((link, idx) => (
            <span key={link.icon} className="flex items-center gap-2">
              {idx > 0 && <span>·</span>}
              <a
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="hover:text-white transition-colors"
              >
                {link.label}
              </a>
            </span>
          ))}
        </div>
      </div>

      {/* Top Right*/}
      <div className="hidden lg:block absolute top-6 right-6 lg:top-12 lg:right-12 text-right font-medium text-md md:text-lg">
        <div className="text-white/90 lg:mb-1">{TOP_RIGHT.location}</div>
        <div className="text-white/40 flex items-center justify-end gap-3">
          <span>{time || "--:--:--"}</span>
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-400/80 animate-pulse" />
        </div>
      </div>

      <MobileMenu
        active={active}
        isOpen={mobileMenuOpen}
        onToggle={() => setMobileMenuOpen((prev) => !prev)}
        onClose={() => setMobileMenuOpen(false)}
        onNavigate={handleNavClick}
      />

      <DesktopNav active={active} onNavigate={handleNavClick} />

      {/* Bottom Left */}
      <div
        ref={bottomLeftRef}
        data-chrome-bottom  
        className={`absolute bottom-6 left-6 md:bottom-12 md:left-12 font-semibold text-sm md:text-xl text-white/80 ${bottomLeftClass}`}>
        &copy; {BOTTOM_LEFT.currentYear}
      </div>

      {/* Bottom Right */}
      <div
        ref={bottomRightRef}
        data-chrome-bottom
        className={`absolute bottom-6 right-6 md:bottom-18 lg:right-12 text-right text-md font-medium md:text-xl text-white/80 max-w-1/2 md:max-w-xl ${bottomRightClass}`}>
        {BOTTOM_RIGHT.bio}
      </div>

    </div>
  );
}

