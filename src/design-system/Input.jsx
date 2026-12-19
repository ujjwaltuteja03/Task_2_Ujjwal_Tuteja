import { useId } from "react";

export default function Input({ label, hint, error, ...props }) {
  const id = useId();
  return (
    <div className="ds-field">
      <label className="ds-label" htmlFor={id}>{label}</label>
      <input
        id={id}
        className={`ds-input ${error ? "ds-input--error" : ""}`}
        aria-invalid={!!error}
        aria-describedby={error || hint ? `${id}-d` : undefined}
        {...props}
      />
      {(error || hint) && (
        <span id={`${id}-d`} className={error ? "ds-error" : "ds-hint"}>{error || hint}</span>
      )}
    </div>
  );
}