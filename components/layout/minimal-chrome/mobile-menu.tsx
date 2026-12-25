"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ListSortDescending, X, ArrowUpRight } from "lucide-react";
import { BOTTOM_RIGHT, SECTIONS, type SectionId } from "@/lib/data/minimal-chrome.data";

interface MobileMenuProps {
  active: SectionId;
  isOpen: boolean;
  onToggle: () => void;
  onClose: () => void;
  onNavigate: (e: React.MouseEvent<HTMLAnchorElement>, id: string) => void;
}

const SHUTTER_COLS = [0, 1, 2, 3];
const EASE_SHUTTER = [0.76, 0, 0.24, 1] as const;
const EASE_TEXT = [0.22, 1, 0.36, 1] as const;

export function MobileMenu({ active, isOpen, onToggle, onClose, onNavigate }: MobileMenuProps) {
  return (
    <>
      <div className="pointer-events-auto lg:hidden absolute top-6 right-6 z-50">
        <button
          type="button"
          onClick={onToggle}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          className="relative flex h-7 w-7 md:h-10 md:w-10 items-center justify-center text-white cursor-pointer"
        >
          <AnimatePresence mode="wait" initial={false}>
            {isOpen ? (
              <motion.span
                key="close"
                initial={{ opacity: 0, rotate: -180, scale: 0.5 }}
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                exit={{ opacity: 0, rotate: 180, scale: 0.5 }}
                transition={{ duration: 0.3, ease: EASE_TEXT }}
                className="flex items-center justify-center"
              >
                <X aria-hidden="true" className="h-5 w-5 md:h-10 md:w-10" />
              </motion.span>
            ) : (
              <motion.span
                key="menu"
                initial={{ opacity: 0, rotate: 180, scale: 0.5 }}
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                exit={{ opacity: 0, rotate: -180, scale: 0.5 }}
                transition={{ duration: 0.3, ease: EASE_TEXT }}
                className="flex items-center justify-center"
              >
                <span className="inline-flex -scale-x-100">
                  <ListSortDescending aria-hidden="true" className="h-5 w-5 md:h-10 md:w-10" />
                </span>
              </motion.span>
            )}
          </AnimatePresence>
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="fullscreen-menu"
            initial={{ opacity: 1 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 1, transition: { duration: 0.95 } }}
            className="pointer-events-auto fixed inset-0 z-40 flex flex-col justify-end px-6 pb-16 lg:hidden"
          >
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 grid grid-cols-4">
              {SHUTTER_COLS.map((col) => (
                <motion.div
                  key={col}
                  initial={{ scaleY: 0 }}
                  animate={{ scaleY: 1 }}
                  exit={{
                    scaleY: 0,
                    transition: {
                      duration: 0.45,
                      delay: 0.28 + col * 0.06,
                      ease: EASE_SHUTTER,
                    },
                  }}
                  transition={{ duration: 0.55, delay: col * 0.045, ease: EASE_SHUTTER }}
                  style={{ transformOrigin: "top" }}
                  className="h-full w-full bg-bg/95 backdrop-blur-md border-r border-white/[0.03] last:border-r-0"                />
              ))}
            </div>

            <div className="relative z-10 flex flex-col gap-8">
              <div>
                <motion.p
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8, transition: { duration: 0.2, delay: 0 } }}
                  transition={{ duration: 0.3, delay: 0.22 }}
                  className="mb-4 font-mono text-xs md:text-xs tracking-[0.25em] uppercase text-white/40"
                >
                  Menu
                </motion.p>

                <nav aria-label="Mobile navigation" className="flex flex-col">
                  {SECTIONS.map((item, idx) => {
                    const isActive = active === item.id;
                    return (
                      <div key={item.id} className="relative">
                        <motion.div
                          aria-hidden="true"
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: 1 }}
                          exit={{
                            scaleX: 0,
                            transition: { duration: 0.25, delay: idx * 0.025, ease: EASE_SHUTTER },
                          }}
                          transition={{ duration: 0.45, delay: 0.18 + idx * 0.05, ease: EASE_SHUTTER }}
                          style={{ transformOrigin: "left" }}
                          className="w-full border-t border-white/15"
                        />

                        <div className="overflow-hidden py-2.5 md:py-4">
                          <motion.a
                            href={`#${item.id}`}
                            initial={{ y: "105%", opacity: 0 }}
                            animate={{ y: "0%", opacity: 1 }}
                            exit={{
                              y: "-105%",
                              opacity: 0,
                              transition: { duration: 0.25, delay: idx * 0.025, ease: EASE_TEXT },
                            }}
                            transition={{ duration: 0.45, delay: 0.24 + idx * 0.05, ease: EASE_TEXT }}
                            onClick={(e) => {
                              onNavigate(e, item.id);
                              onClose();
                            }}
                            className={`group flex items-baseline justify-between transition-colors ${
                              isActive ? "text-white" : "text-white/45 hover:text-white"
                            }`}
                          >
                            <span className="flex items-baseline gap-3 md:gap-5">
                              <span className="font-mono text-xs md:text-sm text-white/35">
                                {String(idx + 1).padStart(2, "0")}
                              </span>
                              <span className="text-3xl md:text-6xl font-medium tracking-tight">
                                {item.label}
                              </span>
                            </span>

                            <ArrowUpRight
                              aria-hidden="true"
                              className={`h-5 w-5 md:h-8 md:w-8 shrink-0 transition-[opacity,transform] duration-300 ${
                                isActive
                                  ? "opacity-100 translate-x-0 translate-y-0"
                                  : "opacity-0 -translate-x-2 translate-y-2 group-hover:opacity-60 group-hover:translate-x-0 group-hover:translate-y-0"
                              }`}
                            />
                          </motion.a>
                        </div>
                      </div>
                    );
                  })}

                  <motion.div
                    aria-hidden="true"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    exit={{
                      scaleX: 0,
                      transition: { duration: 0.25, delay: 0.1, ease: EASE_SHUTTER },
                    }}
                    transition={{ duration: 0.45, delay: 0.18 + SECTIONS.length * 0.05, ease: EASE_SHUTTER }}
                    style={{ transformOrigin: "left" }}
                    className="w-full border-t border-white/15"
                  />
                </nav>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8, transition: { duration: 0.2, delay: 0, ease: EASE_TEXT } }}
                transition={{ duration: 0.35, delay: 0.45, ease: EASE_TEXT }}
                className="flex flex-wrap items-center gap-2"
              >
                {BOTTOM_RIGHT.links.map((link) => (
                  <a
                    key={link.icon}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="border border-primary/20 px-3 py-1 font-mono text-xs md:text-sm uppercase tracking-wider text-white/80 hover:bg-white hover:text-surface transition-colors rounded-sm"
                  >
                    {link.label}
                  </a>
                ))}
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
