"use client";

import { motion } from "framer-motion";
import { heroContent, heroButtonContainer } from "@/lib/animations";
import { Button } from "@/components/ui/button";
import { ArrowDown } from "lucide-react";

const CV_URL =
  "https://www.canva.com/design/DAG-SG-XbFE/fAA1VVO0OFh3db47JcdWXA/edit?utm_content=DAG-SG-XbFE&utm_campaign=designshare&utm_medium=link2&utm_source=sharebutton";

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
          <p className="text-sm md:text-lg font-medium tracking-widest text-text/70 mb-4">
            Dealova Nabila&nbsp;&nbsp;/&nbsp;&nbsp;Software Engineer
          </p>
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

          <p className="mt-5 md:mt-6 text-base md:text-lg text-text/70 leading-relaxed">
            Crafting responsive web applications, robust interfaces, and
            reliable digital tools with modern web stacks.
          </p>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.8, duration: 0.6 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 text-white/30"
      >
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <ArrowDown className="h-4 w-4 animate-bounce" />
      </motion.div>
    </section>
  );
}
