"use client";

interface InlineInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  type?: "text" | "email";
  hasError?: boolean;
  ariaLabel: string;
}

export function InlineInput({
  value,
  onChange,
  placeholder,
  type = "text",
  hasError = false,
  ariaLabel,
}: InlineInputProps) {
  const charCount = Math.max(value.length, placeholder.length);

  return (
    <input
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      aria-label={ariaLabel}
      style={{ width: `${charCount + 0.5}ch` }}
      className={`inline-block max-w-full bg-transparent border-b pb-0.5 text-white/90 placeholder:text-white/35 focus:outline-none transition-colors ${
        hasError
          ? "border-red-500/80 focus:border-red-400"
          : "border-white/25 focus:border-white/75"
      }`}
    />
  );
}

interface CycleOptionProps {
  options: readonly string[];
  index: number;
  onCycle: () => void;
  ariaLabel: string;
}

export function CycleOption({ options, index, onCycle, ariaLabel }: CycleOptionProps) {
  return (
    <button
      type="button"
      onClick={onCycle}
      aria-label={ariaLabel}
      className="group relative inline-flex items-baseline gap-1 border-b border-white/25 pb-0.5 text-white/65 hover:text-white hover:border-white/70 transition-colors cursor-pointer text-left"
    >
      <span>{options[index]}</span>
      <sup className="font-mono text-xs md:text-xs text-white/35 group-hover:text-white/65 transition-colors select-none">
        {index + 1}/{options.length}
      </sup>
    </button>
  );
}

