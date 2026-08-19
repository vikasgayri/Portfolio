import { useState } from "react";

type Props = {
  label: string;
  name: string;
  type?: string;
  textarea?: boolean;
  required?: boolean;
};

export default function FormField({ label, name, type = "text", textarea, required }: Props) {
  const [focused, setFocused] = useState(false);
  const [value, setValue] = useState("");
  const floating = focused || value.length > 0;

  const shared =
    "peer w-full rounded-xl border border-ink-border bg-ink-elevated/60 px-4 pb-2.5 pt-6 text-sm text-paper outline-none transition-colors duration-300 focus:border-accent-soft/60";

  return (
    <div className="relative">
      {textarea ? (
        <textarea
          id={name}
          name={name}
          required={required}
          rows={5}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          className={`${shared} resize-none`}
        />
      ) : (
        <input
          id={name}
          name={name}
          type={type}
          required={required}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          className={shared}
        />
      )}
      <label
        htmlFor={name}
        className={`pointer-events-none absolute left-4 font-mono transition-all duration-200 ${
          floating
            ? "top-2 text-[11px] text-accent-soft"
            : "top-1/2 -translate-y-1/2 text-sm text-paper-faint"
        }`}
      >
        {label}
      </label>
      <span
        className={`pointer-events-none absolute inset-0 rounded-xl transition-shadow duration-300 ${
          focused ? "shadow-[0_0_0_3px_rgba(124,127,245,0.15)]" : ""
        }`}
      />
    </div>
  );
}
