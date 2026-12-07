// Elementos de marca: Luz (gradiente com grão), Grelha, Frequência, Etiqueta de cantos.
const LUZ = ["mare", "iridescente", "brasa", "abismo"];

export function Luz({ variant = "mare", as: Tag = "div", className = "", style, children, ...rest }) {
  if (!LUZ.includes(variant)) throw new Error(`Luz: variante desconhecida "${variant}"`);
  return (
    <Tag className={`o-luz o-luz--${variant} ${className}`.trim()} style={style} {...rest}>
      {children}
    </Tag>
  );
}

export function Grelha({ as: Tag = "div", className = "", children, ...rest }) {
  return <Tag className={`o-grelha ${className}`.trim()} {...rest}>{children}</Tag>;
}

// Senoides hairline que convergem num nó. lines: 12–24.
export function Frequencia({ lines = 16, width = 900, height = 220, animate = true, className = "", style }) {
  const paths = [];
  for (let i = 0; i < lines; i++) {
    const t = i / (lines - 1) - 0.5;
    const pts = [];
    for (let s = 0; s <= 160; s++) {
      const u = s / 160;
      const y = height / 2 + Math.sin(u * Math.PI * 2.1 + 0.6) * height * 0.22
        + t * height * 0.55 * (Math.pow(Math.abs(u - 0.4), 0.9) * 1.6 + 0.02);
      pts.push(`${(width * u).toFixed(1)} ${y.toFixed(1)}`);
    }
    paths.push(<path key={i} d={`M${pts.join(" L")}`} vectorEffect="non-scaling-stroke" />);
  }
  return (
    <svg className={`o-freq ${animate ? "o-freq--anim" : ""} ${className}`.trim()} viewBox={`0 0 ${width} ${height}`}
      width="100%" preserveAspectRatio="none" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true" style={style}>
      {paths}
    </svg>
  );
}

// Composição de cantos: topLeft (Farol/logo), topRight (CTA ↘), bottomLeft (categoria), bottomRight (001 — 20 / 26).
export function Etiqueta({ topLeft, topRight, bottomLeft, bottomRight, children, className = "", style }) {
  return (
    <div className={className} style={{ display: "grid", gridTemplateRows: "auto 1fr auto", ...style }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }} className="o-meta">
        <span>{topLeft}</span><span>{topRight}</span>
      </div>
      <div style={{ alignSelf: "end" }}>{children}</div>
      <div style={{ display: "flex", justifyContent: "space-between", marginTop: 16 }} className="o-meta">
        <span>{bottomLeft}</span><span>{bottomRight}</span>
      </div>
    </div>
  );
}
