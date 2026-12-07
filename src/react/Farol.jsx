// Farol — símbolo da ONDA (redesenho 2026). Horizontal 100 : vertical 84.
// Com círculo a partir de 32px; abaixo usa a versão sólida automaticamente.
const STAR = "M0.00 -84.00 C3.50 -7.56 9.00 -2.94 100.00 0.00 C9.00 2.94 3.50 7.56 0.00 84.00 C-3.50 7.56 -9.00 2.94 -100.00 0.00 C-9.00 -2.94 -3.50 -7.56 0.00 -84.00Z";
const STAR_SOLID = "M0.00 -84.00 C6.00 -13.44 16.00 -5.04 100.00 0.00 C16.00 5.04 6.00 13.44 0.00 84.00 C-6.00 13.44 -16.00 5.04 -100.00 0.00 C-16.00 -5.04 -6.00 -13.44 0.00 -84.00Z";

export function Farol({ size = 24, ring, title, className = "", ...rest }) {
  const withRing = ring ?? size >= 32;
  return (
    <svg
      className={`o-farol ${className}`.trim()}
      viewBox="-120 -100 240 200"
      width={Math.round(size * 1.2)}
      height={size}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      {...rest}
    >
      {title && <title>{title}</title>}
      {withRing && <circle r="46" fill="none" stroke="currentColor" strokeWidth="3.6" />}
      <path d={withRing ? STAR : STAR_SOLID} fill="currentColor" />
    </svg>
  );
}

export function Loader({ size = 32, label = "A carregar" }) {
  return (
    <span role="status" style={{ display: "inline-flex", alignItems: "center", gap: 12 }}>
      <span className="o-loader" style={{ display: "inline-block" }}><Farol size={size} /></span>
      <span className="o-meta o-muted">{label}</span>
    </span>
  );
}
