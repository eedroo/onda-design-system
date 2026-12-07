// Gera src/css/tokens.css a partir de tokens/tokens.json (a fonte única).
// tokens.json usa o formato do artefacto Design System do Claude: famílias como
// listas {name, value, usage}; cores com valor por tema; "{nome}" é um alias.
// Correr: npm run build:tokens
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const t = JSON.parse(readFileSync(join(root, "tokens/tokens.json"), "utf8"));
const themes = t.color.themes.map((th) => th.id);
const first = themes[0];

const ref = (v) => (typeof v === "string" && /^\{.+\}$/.test(v) ? `var(--${v.slice(1, -1)})` : v);
const valueFor = (tok, theme) =>
  typeof tok.value === "string" ? (theme === first ? tok.value : undefined) : tok.value[theme];
const px = (v) => (typeof v === "number" ? `${v}px` : v);

const themed = [...t.color.tokens, ...(t.shadow?.tokens ?? [])];
const blocks = themes.map((theme) => {
  const sel = theme === first ? `:root, [data-theme="${theme}"]` : `[data-theme="${theme}"]`;
  const decls = themed
    .map((tok) => [tok.name, valueFor(tok, theme)])
    .filter(([, v]) => v !== undefined)
    .map(([n, v]) => `  --${n}: ${ref(v)};`);
  return `${sel} {\n${decls.join("\n")}\n}`;
});

const plain = ["spacing", "radius", "blur", "opacity"]
  .flatMap((fam) => t[fam]?.tokens ?? [])
  .map((tok) => `  --${tok.name}: ${tok.value};`);
const families = Object.entries(t.type.families).map(([k, v]) => `  --font-${k}: ${v};`);
const motion = [
  "  --ease-mare: cubic-bezier(0.22, 1, 0.36, 1);",
  "  --ease-ressaca: cubic-bezier(0.65, 0, 0.35, 1);",
  "  --dur-fast: 160ms;",
  "  --dur-base: 320ms;",
  "  --dur-slow: 640ms;",
];

const styles = t.type.groups.flatMap((g) =>
  g.styles.map((s) => {
    const fam = s.family ?? g.family;
    const d = [
      `font-family: var(--font-${fam});`,
      `font-size: ${px(s.fontSize)};`,
      s.lineHeight !== undefined && `line-height: ${s.lineHeight};`,
      s.fontWeight !== undefined && `font-weight: ${s.fontWeight};`,
      s.letterSpacing && `letter-spacing: ${s.letterSpacing};`,
      s.fontStyle && `font-style: ${s.fontStyle};`,
      s.name === "t-impact" || s.name === "t-meta" ? "text-transform: uppercase;" : null,
    ].filter(Boolean);
    return `.${s.name} { ${d.join(" ")} }`;
  })
);

const out = `/* ONDA — gerado de tokens/tokens.json por scripts/build-tokens.mjs. Não editar à mão. */
${blocks.join("\n\n")}

:root {
${[...plain, ...families, ...motion].join("\n")}
}

${styles.join("\n")}
`;
writeFileSync(join(root, "src/css/tokens.css"), out);
console.log(`tokens.css: ${themed.length} tokens com tema, ${plain.length} simples, ${styles.length} estilos de texto`);
