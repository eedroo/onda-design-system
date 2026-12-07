// GlassCard: vidro sobre Luz ou fotografia. CaseCard: case 4:5 com meta mono.
export function GlassCard({ meta, title, children, className = "", ...rest }) {
  return (
    <div className={`o-glass ${className}`.trim()} {...rest}>
      {meta && <div className="o-meta o-muted">{meta}</div>}
      {title && <h4 className="t-h4" style={{ margin: "12px 0 8px" }}>{title}</h4>}
      {children && <div className="t-small">{children}</div>}
    </div>
  );
}

export function CaseCard({ href, image, alt = "", meta, title }) {
  return (
    <a className="o-case" href={href}>
      <div className="o-case__img">{typeof image === "string" ? <img src={image} alt={alt} /> : image}</div>
      <div className="o-meta o-muted">{meta}</div>
      <div className="t-h4">{title}</div>
    </a>
  );
}

export function Stat({ value, label, highlight }) {
  return (
    <div>
      <div className="o-stat__num" style={highlight ? { color: "var(--sinal)" } : undefined}>{value}</div>
      <div className="o-stat__label o-meta o-muted">{label}</div>
    </div>
  );
}

// Lista numerada 01. 02. entre hairlines, em duas colunas.
export function IndexList({ items }) {
  return (
    <ol className="o-index">
      {items.map((it, i) => (
        <li key={i}>
          <span className="o-index__n">{String(i + 1).padStart(2, "0")}.</span>
          {it}
        </li>
      ))}
    </ol>
  );
}
