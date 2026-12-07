import { Farol } from "./Farol.jsx";

// Etiqueta em pill, mono maiúsculas. farol: mostra o Farol dos dois lados.
export function Chip({ active, farol, className = "", children, ...rest }) {
  return (
    <span className={["o-chip", active && "is-active", className].filter(Boolean).join(" ")} {...rest}>
      {farol && <Farol size={12} />}
      {children}
      {farol && <Farol size={12} />}
    </span>
  );
}
