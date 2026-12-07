// Botões em pill. variant: "primary" | "brand" | "secondary". size: "md" | "sm".
// Para links de canto usar <CornerLink>.
export function Button({ variant = "primary", size = "md", arrow, as: Tag = "button", className = "", children, ...rest }) {
  const cls = ["o-btn", `o-btn--${variant}`, size === "sm" && "o-btn--sm", className].filter(Boolean).join(" ");
  const showArrow = arrow ?? variant === "brand";
  return (
    <Tag className={cls} {...rest}>
      {children}
      {showArrow && <span className="o-arrow" aria-hidden="true">↘</span>}
    </Tag>
  );
}

export function CornerLink({ children, className = "", ...rest }) {
  return (
    <a className={`o-link ${className}`.trim()} {...rest}>
      {children} <span aria-hidden="true">↘</span>
    </a>
  );
}
