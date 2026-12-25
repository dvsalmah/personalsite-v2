"use client";

import { useRef } from "react";
import { Send } from "lucide-react";
import { TIMELINE_OPTIONS, TOPIC_OPTIONS, CONTACT_GREETING } from "@/lib/data/contact.data";
import { useContactForm } from "@/hooks/useContactForm";
import { CycleOption, InlineInput } from "./inline-fields";
import { ContactParticles } from "@/components/sections/contact/contact-particles";

export default function ContactSection({
  sectionClassName,
  containerClassName,
}: {
  sectionClassName?: string;
  containerClassName?: string;
}) {
  const contentRef = useRef<HTMLDivElement>(null);
  const { state, isFormComplete, updateField, handleSubmit } = useContactForm();

  return (
    <section
      id="contact"
      className="relative min-h-screen w-full overflow-hidden"
    >
      <div className="absolute inset-0 z-0">
        <ContactParticles />
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[5] bg-gradient-to-b from-transparent via-transparent to-slate-950/40"
      />

      <div
        className={`relative z-20 flex min-h-screen items-center justify-center ${sectionClassName || "py-24"}`}
      >
        <div className={`w-full ${containerClassName || "max-w-4xl mx-auto px-6"}`}>
          <form
            onSubmit={handleSubmit}
            noValidate
            className="mx-auto max-w-full lg:max-w-5xl"
          >
            <div ref={contentRef} className="text-2xl sm:text-3xl md:text-4xl lg:text-6xl font-normal leading-[1.45] tracking-tight will-change-[transform,opacity]">
              <p className="text-white">{CONTACT_GREETING}</p>

              <p className="mt-1 flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                <span>I&apos;m</span>
                <InlineInput
                  value={state.name}
                  onChange={(v) => updateField("name", v)}
                  placeholder="your name"
                  hasError={state.showErrors && !state.name.trim()}
                  ariaLabel="Your name"
                />
                <span>from</span>
                <InlineInput
                  value={state.company}
                  onChange={(v) => updateField("company", v)}
                  placeholder="company"
                  hasError={state.showErrors && !state.company.trim()}
                  ariaLabel="Your company"
                />
                <span>.</span>
              </p>

              <p className="mt-1 flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                <span>I&apos;d like to talk about</span>
                <CycleOption
                  options={TOPIC_OPTIONS}
                  index={state.topicIdx}
                  onCycle={() => updateField("topicIdx", (state.topicIdx + 1) % TOPIC_OPTIONS.length)}
                  ariaLabel="Select topic"
                />
                <span>,</span>
              </p>

              <p className="mt-1 flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                <span>ideally</span>
                <CycleOption
                  options={TIMELINE_OPTIONS}
                  index={state.timelineIdx}
                  onCycle={() => updateField("timelineIdx", (state.timelineIdx + 1) % TIMELINE_OPTIONS.length)}
                  ariaLabel="Select timeline"
                />
                <span>.</span>
              </p>

              <p className="mt-1 flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                <span>You can reach me at</span>
                <InlineInput
                  type="email"
                  value={state.email}
                  onChange={(v) => updateField("email", v)}
                  placeholder="your email"
                  hasError={state.showErrors && !state.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)}
                  ariaLabel="Your email"
                />
                <span>.</span>
              </p>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <button
                type="submit"
                disabled={state.status === "submitting"}
                className={`group inline-flex items-center gap-3 rounded-sm px-6 py-2.5 text-xl md:text-5xl font-normal transition-all duration-300 cursor-pointer ${isFormComplete
                    ? "text-white hover:text-primary"
                    : "text-white/40"
                  }`}
              >
                <Send aria-hidden="true" className="h-5 w-5 md:h-8 md:w-8 lg:h-14 lg:w-14 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                <span>{state.status === "submitting" ? "Sending" : "Send"}</span>
              </button>

              {state.feedback && (
                <span
                  className={`text-sm md:text-base font-mono ${state.status === "success" ? "text-emerald-400" : "text-red-400"
                    }`}
                >
                  {state.feedback}
                </span>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
