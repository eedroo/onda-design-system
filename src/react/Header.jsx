// Header segmentado por hairlines: logo | navegação | ações.
// glass: usar quando a página já fez scroll sobre conteúdo.
export function Header({ logo, links = [], actions, glass, className = "" }) {
  const style = glass
    ? { background: "var(--surface-glass)", backdropFilter: "blur(var(--blur-glass))", WebkitBackdropFilter: "blur(var(--blur-glass))" }
    : undefined;
  return (
    <header className={`o-header ${className}`.trim()} style={style}>
      <div>{logo}</div>
      <nav>
        {links.map((l) => (
          <a key={l.href} href={l.href} className={l.current ? "is-current" : undefined} aria-current={l.current ? "page" : undefined}>
            {l.label}
          </a>
        ))}
      </nav>
      <div className="o-header__end">{actions}</div>
    </header>
  );
}
