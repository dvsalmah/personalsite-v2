import { useState } from "react";
import { sendEmailAction } from "@/app/actions/sendEmail";
import { TOPIC_OPTIONS, TIMELINE_OPTIONS } from "@/lib/data/contact.data";

interface ContactFormState {
  name: string;
  company: string;
  email: string;
  topicIdx: number;
  timelineIdx: number;
  showErrors: boolean;
  status: "idle" | "submitting" | "success" | "error";
  feedback: string;
}

export function useContactForm() {
  const [state, setState] = useState<ContactFormState>({
    name: "",
    company: "",
    email: "",
    topicIdx: 0,
    timelineIdx: 0,
    showErrors: false,
    status: "idle",
    feedback: "",
  });

  const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(state.email.trim());
  const isFormComplete =
    state.name.trim().length > 0 &&
    state.company.trim().length > 0 &&
    isEmailValid;

  const updateField = (field: keyof Omit<ContactFormState, "status" | "feedback">, value: any) => {
    setState((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!isFormComplete) {
      setState((prev) => ({ ...prev, showErrors: true }));
      return;
    }

    setState((prev) => ({ ...prev, status: "submitting", feedback: "" }));

    const message = [
      `Hi Dealova,`,
      `I'm ${state.name.trim()} from ${state.company.trim()}.`,
      `I'd like to talk about ${TOPIC_OPTIONS[state.topicIdx]}, ideally ${TIMELINE_OPTIONS[state.timelineIdx]}.`,
      `You can reach me at ${state.email.trim()}.`,
    ].join("\n");

    const result = await sendEmailAction({
      name: state.name.trim(),
      email: state.email.trim(),
      subject: `${TOPIC_OPTIONS[state.topicIdx]} — ${state.company.trim()}`,
      message,
    });

    if (result.success) {
      setState((prev) => ({
        ...prev,
        status: "success",
        feedback: "Message sent! I'll get back to you soon.",
        name: "",
        company: "",
        email: "",
        showErrors: false,
      }));
    } else {
      setState((prev) => ({
        ...prev,
        status: "error",
        feedback: result.error || "Failed to send message. Please try again.",
      }));
    }
  };

  return {
    state,
    isFormComplete,
    isEmailValid,
    updateField,
    handleSubmit,
  };
}
