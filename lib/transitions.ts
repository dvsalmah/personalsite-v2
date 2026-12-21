"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export class SectionTransitionController {
  private scrollTriggers: ScrollTrigger[] = [];

  setupProjectsToContactTransition() {
    const contactSection = document.getElementById("contact");
    if (!contactSection) return;
    const contentWrapper = contactSection.querySelector("[ref='contentRef']");
    if (!contentWrapper) return;

    const formElements = contentWrapper.querySelectorAll("p");
    const button = contactSection.querySelector("button[type='submit']");

    if (formElements.length === 0) return;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: contactSection,
        start: "top 80%",
        end: "top 20%",
        scrub: 1.2,
        markers: false,
      },
    });

    tl.fromTo(
      formElements,
      {
        opacity: 0,
        y: 40,
        x: -30,
        filter: "blur(8px)",
      },
      {
        opacity: 1,
        y: 0,
        x: 0,
        filter: "blur(0px)",
        duration: 1.2,
        ease: "power2.out",
        stagger: {
          amount: 0.6,
          from: "start",
          ease: "power1.inOut",
        },
      },
      0
    );

    if (button) {
      tl.fromTo(
        button,
        {
          opacity: 0,
          scale: 0.95,
          y: 20,
        },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.8,
          ease: "back.out",
        },
        0.4
      );
    }
  }

  setupChromeTransitions() {
    const chromeElements = document.querySelectorAll("[data-chrome-bottom]");
    if (chromeElements.length === 0) return;
    gsap.to(chromeElements, {
      scrollTrigger: {
        trigger: document.getElementById("skills"),
        start: "top top",
        end: "+=1000",
        scrub: 0.6,
      },
      opacity: 0.5,
      y: 10,
      ease: "power1.inOut",
    });
  }

  setupParticleFadeTransition() {
    const starField = document.querySelector('[data-star-field]');
    const contactSection = document.getElementById("contact");

    if (!starField || !contactSection) return;

    gsap.to(starField, {
      scrollTrigger: {
        trigger: contactSection,
        start: "top 100%",
        end: "top 50%",
        scrub: 1,
      },
      opacity: 0.3,
      ease: "power1.out",
    });
  }

  initialize() {
    if (typeof window !== "undefined") {
      requestAnimationFrame(() => {
        this.setupProjectsToContactTransition();
        this.setupChromeTransitions();
        this.setupParticleFadeTransition();
      });
    }
  }
  cleanup() {
    ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
  }
}

let controller: SectionTransitionController | null = null;

export function initSectionTransitions() {
  if (!controller) {
    controller = new SectionTransitionController();
    controller.initialize();
  }
  return controller;
}

export function cleanupSectionTransitions() {
  if (controller) {
    controller.cleanup();
    controller = null;
  }
}
