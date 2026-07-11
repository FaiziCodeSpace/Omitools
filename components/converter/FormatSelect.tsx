import type { FormatDefinition } from "@/types/formats";

interface FormatSelectProps {
  id: string;
  label: string;
  disabled?: boolean;
  value: string | null;
  options: FormatDefinition[];
  onChange?: (ext: string) => void;
  placeholder?: string;
}

export default function FormatSelect({
  id,
  label,
  disabled = false,
  value,
  options,
  onChange,
  placeholder = "Select a format",
}: FormatSelectProps) {
  return (
    <div className="format-select">
      <label htmlFor={id}>{label}</label>
      <select
        id={id}
        disabled={disabled}
        value={value ?? ""}
        onChange={(e) => onChange?.(e.target.value)}
        aria-label={label}
      >
        {!value && (
          <option value="" disabled>
            {placeholder}
          </option>
        )}
        {options.map((format) => (
          <option key={format.ext} value={format.ext}>
            .{format.ext} — {format.label}
          </option>
        ))}
      </select>
    </div>
  );
}
