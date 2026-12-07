import { useId } from "react";

export function Field({ label, error, className = "", ...inputProps }) {
  const id = useId();
  const errId = error ? `${id}-err` : undefined;
  return (
    <label className={`o-field ${className}`.trim()} htmlFor={id}>
      <span className="o-meta o-muted">{label}</span>
      <input id={id} className={["o-input", error && "is-error"].filter(Boolean).join(" ")}
        aria-invalid={error ? true : undefined} aria-describedby={errId} {...inputProps} />
      {error && <span id={errId} className="o-field__error">{error}</span>}
    </label>
  );
}

export function Toggle({ checked, onChange, label }) {
  return (
    <label style={{ display: "inline-flex", gap: 12, alignItems: "center", cursor: "pointer" }}>
      <button type="button" role="switch" aria-checked={!!checked} className={["o-toggle", checked && "is-on"].filter(Boolean).join(" ")}
        onClick={() => onChange?.(!checked)} />
      {label}
    </label>
  );
}
