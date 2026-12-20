"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send } from "lucide-react";
import { sendEmailAction } from "@/app/actions/sendEmail";
import { CONTACT_GREETING, TIMELINE_OPTIONS, TOPIC_OPTIONS } from "@/lib/data/contact.data";
import { CycleOption, InlineInput } from "./contact/inline-fields";

type SubmitStatus = "idle" | "submitting" | "success" | "error";

export default function ContactSection({
  sectionClassName,
  containerClassName,
}: {
  sectionClassName?: string;
  containerClassName?: string;
}) {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [topicIdx, setTopicIdx] = useState(0);
  const [timelineIdx, setTimelineIdx] = useState(0);
  const [showErrors, setShowErrors] = useState(false);
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [feedback, setFeedback] = useState("");

  const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  const isFormComplete = name.trim().length > 0 && company.trim().length > 0 && isEmailValid;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isFormComplete) {
      setShowErrors(true);
      return;
    }

    setStatus("submitting");
    setFeedback("");

    const message = [
      `Hi Dealova,`,
      `I'm ${name.trim()} from ${company.trim()}.`,
      `I'd like to talk about ${TOPIC_OPTIONS[topicIdx]}, ideally ${TIMELINE_OPTIONS[timelineIdx]}.`,
      `You can reach me at ${email.trim()}.`,
    ].join("\n");

    const result = await sendEmailAction({
      name: name.trim(),
      email: email.trim(),
      subject: `${TOPIC_OPTIONS[topicIdx]} — ${company.trim()}`,
      message,
    });

    if (result.success) {
      setStatus("success");
      setFeedback("Message sent! I'll get back to you soon.");
      setName("");
      setCompany("");
      setEmail("");
      setShowErrors(false);
    } else {
      setStatus("error");
      setFeedback(result.error || "Failed to send message. Please try again.");
    }
  };

  return (
    <section
      id="contact"
      className={`relative flex min-h-screen items-center justify-center text-white ${sectionClassName || "py-24"}`}
    >
      <div className={`w-full ${containerClassName || "max-w-4xl mx-auto px-6"}`}>
        <motion.form
          onSubmit={handleSubmit}
          noValidate
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-full lg:max-w-5xl text-2xl sm:text-3xl md:text-4xl lg:text-6xl font-normal leading-[1.45] tracking-tight"
        >
          <p className="text-white">{CONTACT_GREETING}</p>

          <p className="mt-1 flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
            <span>I&apos;m</span>
            <InlineInput
              value={name}
              onChange={setName}
              placeholder="your name"
              hasError={showErrors && !name.trim()}
              ariaLabel="Your name"
            />
            <span>from</span>
            <InlineInput
              value={company}
              onChange={setCompany}
              placeholder="company"
              hasError={showErrors && !company.trim()}
              ariaLabel="Your company"
            />
            <span>.</span>
          </p>

          <p className="mt-1 flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
            <span>I&apos;d like to talk about</span>
            <CycleOption
              options={TOPIC_OPTIONS}
              index={topicIdx}
              onCycle={() => setTopicIdx((prev) => (prev + 1) % TOPIC_OPTIONS.length)}
              ariaLabel="Select topic"
            />
            <span>,</span>
          </p>

          <p className="mt-1 flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
            <span>ideally</span>
            <CycleOption
              options={TIMELINE_OPTIONS}
              index={timelineIdx}
              onCycle={() => setTimelineIdx((prev) => (prev + 1) % TIMELINE_OPTIONS.length)}
              ariaLabel="Select timeline"
            />
            <span>.</span>
          </p>

          <p className="mt-1 flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
            <span>You can reach me at</span>
            <InlineInput
              type="email"
              value={email}
              onChange={setEmail}
              placeholder="your email"
              hasError={showErrors && !isEmailValid}
              ariaLabel="Your email"
            />
            <span>.</span>
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <button
              type="submit"
              disabled={status === "submitting"}
              className={`group inline-flex items-center gap-3 rounded-sm px-6 py-2.5 text-xl md:text-5xl font-normal transition-all duration-300 cursor-pointer ${
                isFormComplete
                  ? "text-white hover:text-primary"
                  : "text-white/40"
              }`}
            >
              <Send className="h-5 w-5 md:h-8 md:w-8 lg:h-14 lg:w-14 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              <span>{status === "submitting" ? "Sending" : "Send"}</span>
            </button>

            {feedback && (
              <span
                className={`text-sm md:text-base font-mono ${
                  status === "success" ? "text-emerald-400" : "text-red-400"
                }`}
              >
                {feedback}
              </span>
            )}
          </div>
        </motion.form>
      </div>
    </section>
  );
}
