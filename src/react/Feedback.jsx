import { Farol } from "./Farol.jsx";

// tone: "sucesso" | "aviso" | "erro" | "info" | undefined (neutro). O texto diz o estado.
export function Badge({ tone, children }) {
  return <span className={["o-badge", tone && `o-badge--${tone}`].filter(Boolean).join(" ")}>{children}</span>;
}

export function Toast({ title, children }) {
  return (
    <div className="o-glass o-toast" role="status" style={{ background: "var(--surface)" }}>
      <span style={{ color: "var(--accent-text)" }}><Farol size={20} ring={false} /></span>
      <div>
        <div style={{ fontWeight: 500 }}>{title}</div>
        {children && <div className="o-muted t-small">{children}</div>}
      </div>
    </div>
  );
}
