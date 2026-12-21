"use client";

import { motion } from "framer-motion";
import { heroContent } from "@/lib/animations";
import { ArrowDown } from "lucide-react";

export default function HeroSection({
  sectionClassName,
  containerClassName,
}: {
  sectionClassName?: string;
  containerClassName?: string;
}) {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-start overflow-hidden"
    >
      <div
        className={`relative z-20 w-full flex items-start justify-start ${containerClassName || "" } ${sectionClassName || ""}`}
      >
        <motion.div
          className="max-w-prose text-start"
          variants={heroContent}
          initial="initial"
          animate="animate"
        >
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold leading-[1.05] text-text">
            Simple on top.
            <br />
            <span
              className="text-transparent bg-clip-text"
              style={{
                backgroundImage:
                  "linear-gradient(90deg, var(--primary) 0%, var(--secondary) 100%)",
              }}
            >
              Powerful underneath.
            </span>
          </h1>
        </motion.div>
      </div>

    </section>
  );
}