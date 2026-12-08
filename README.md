# @onda/design-system

Design system da ONDA: tokens, CSS, componentes React e assets de marca. É a fonte única para o site (onda.work), o Onda OS e qualquer agente que produza peças da marca.

Referência visual (brand book, previews ao vivo dos componentes): [ONDA Design System](https://claude.ai/artifact/U4sX3uN6GPYK4U9zJTjUAr).

## Instalar

```bash
npm install github:eedroo/onda-design-system
```

Para fixar uma versão, usar uma tag: `github:eedroo/onda-design-system#v0.1.0`.

## Usar

```jsx
// uma vez, na entrada da app (main.jsx)
import "@onda/design-system/styles.css"; // fontes + tokens + componentes

import { Button, Farol, Luz, Frequencia, Stat } from "@onda/design-system";

export function Hero() {
  return (
    <Luz variant="mare" style={{ minHeight: "80vh", color: "#fff" }}>
      <Frequencia />
      <h1 className="t-display">Estratégia é estrutura.</h1>
      <Button variant="brand">Começar projeto</Button>
    </Luz>
  );
}
```

- Tema: `data-theme="dark"` (Profundo, o principal) ou `data-theme="light"` (Areia) no `<html>` ou em qualquer contentor.
- Envolver a página em `.o-root` para fundo, cor e fonte de base.
- Sem React: importar só `styles.css` e usar as classes `o-*` e `t-*` (ver `src/css/components.css`).
- Os componentes vêm em JSX: o Vite (ou outro bundler com JSX) compila-os na app.

## Conteúdo

| Caminho | O quê |
| --- | --- |
| `tokens/tokens.json` | **Fonte única** dos tokens (cores por tema, tipografia, espaçamento, raios, sombra, blur, grão) |
| `src/css/tokens.css` | Gerado de `tokens.json`. Não editar à mão |
| `src/css/components.css` | Classes dos componentes (`o-btn`, `o-luz`, `o-glass`…) |
| `src/css/fonts.css` | Anton, Inter Tight, JetBrains Mono, Instrument Serif (Google Fonts) |
| `src/react/` | Componentes: Farol, Loader, Button, CornerLink, Chip, Header, GlassCard, CaseCard, Stat, IndexList, Field, Toggle, Badge, Toast, Luz, Grelha, Frequencia, Etiqueta |
| `assets/logo/` | Lockups em contornos: principal, wordmark, TEAM, SPACE, OS, LAB (`-tinta` para fundo claro, `-areia` para escuro) |
| `assets/farol/` | Farol, Farol sólido, Órbita, favicon, avatar |
| `assets/grafismos/` | Frequência, Luz Maré/Iridescente/Brasa, Grelha |
| `assets/materia/` | Matéria 3D (PNG transparente): clay, vidro holográfico e wireframe (`-tinta` para claro, `-areia` para escuro) |
| `docs/` | Brand book: fundamentos, logótipo, imagem e motion, aplicações e regras |
| `scripts/farol.py` | Gera o Farol e os lockups (geometria + Anton em contornos) |
| `scripts/materia/` | Gera a Matéria 3D em three.js (`npm run render:materia`) |

Assets por URL num projeto Vite: `import logo from "@onda/design-system/assets/logo/onda-principal-areia.svg"`.

## Alterar o sistema

1. Editar `tokens/tokens.json` (ou um componente).
2. `npm run check`: regenera `tokens.css` e confirma que todos os componentes renderizam.
3. Commit + tag (`v0.x.y`). Os projetos atualizam a tag no `package.json`.
4. Sincronizar o artefacto Design System (botão "Sync from GitHub" ou `/design-sync` no Claude Code), para que o Claude Design use os mesmos valores.

`tokens.json` segue o formato do artefacto Design System do Claude (listas `{name, value, usage}`, cores por tema, `"{nome}"` como alias). Não converter para o formato DTCG: o artefacto deixa de o ler.
