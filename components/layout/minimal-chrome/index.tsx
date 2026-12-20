"use client";

import { useEffect, useState } from "react";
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
    const ctx = gsap.context(() => {
      SECTIONS.forEach(({ id }) => {
        const el = document.getElementById(id);
        if (!el) return;

        ScrollTrigger.create({
          trigger: el,
          start: "top 50%",
          end: "bottom 50%",
          onEnter: () => setActive(id),
          onEnterBack: () => setActive(id),
        });
      });
    });

    return () => ctx.revert();
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    if (id === "about") {
      router.push("/about");
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div
      aria-label="Site navigation frame"
      className="pointer-events-none fixed inset-0 z-50 p-6 md:p-8 text-[11px] leading-relaxed tracking-wide text-white/60"
    >
      {/* Top Left */}
      <div
        className={`pointer-events-auto absolute top-6 left-6 lg:top-12 lg:left-12 z-40 flex-col font-medium text-lg md:text-xl lg:text-lg ${
          mobileMenuOpen ? "hidden lg:flex" : "flex"
        }`}
      >
        <Link
          href="/about"
          className="text-white/90 flex items-center gap-2 group cursor-pointer"
        >
          {TOP_LEFT.name}
          <MoveRight className="hidden lg:block h-5 w-5 text-white/50 group-hover:text-white group-hover:translate-x-1 group-hover:scale-110 transition-all duration-300" />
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

      {/* Top Right (Desktop Clock) */}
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
      <div className="absolute bottom-6 left-6 md:bottom-12 md:left-12 font-semibold text-sm md:text-xl text-white/80">
        &copy; {BOTTOM_LEFT.currentYear}
      </div>

      {/* Bottom Right */}
      <div className="absolute bottom-6 right-6 md:bottom-18 lg:right-12 text-right text-md font-medium md:text-xl text-white/80 max-w-1/2 md:max-w-xl">
        {BOTTOM_RIGHT.bio}
      </div>
    </div>
  );
}

