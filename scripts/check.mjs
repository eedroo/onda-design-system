// Verifica que os componentes compilam e renderizam (SSR) sem erros.
import { build } from "esbuild";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const res = await build({
  stdin: {
    contents: `
      import React from "react";
      import { renderToStaticMarkup } from "react-dom/server";
      import * as O from "./src/react/index.js";
      const tree = React.createElement("div", { className: "o-root" },
        React.createElement(O.Button, { variant: "brand" }, "Começar projeto"),
        React.createElement(O.CornerLink, { href: "#" }, "Ver case"),
        React.createElement(O.Chip, { farol: true }, "Onda Space"),
        React.createElement(O.Header, { logo: "ONDA", links: [{ href: "/", label: "Início", current: true }] }),
        React.createElement(O.GlassCard, { meta: "01 — Estratégia", title: "Posicionamento" }, "Texto"),
        React.createElement(O.CaseCard, { href: "#", image: "x.svg", meta: "Cliente — 2026", title: "Case" }),
        React.createElement(O.Stat, { value: "+214%", label: "Leads" }),
        React.createElement(O.IndexList, { items: ["A", "B"] }),
        React.createElement(O.Field, { label: "Email", error: "Inválido" }),
        React.createElement(O.Toggle, { checked: true, label: "Newsletter" }),
        React.createElement(O.Badge, { tone: "sucesso" }, "Publicado"),
        React.createElement(O.Toast, { title: "Aprovado" }),
        React.createElement(O.Loader),
        React.createElement(O.Farol, { size: 16 }),
        React.createElement(O.Luz, { variant: "brasa" }, React.createElement(O.Frequencia)),
        React.createElement(O.Etiqueta, { topLeft: "x", bottomRight: "001" }, "Headline"),
      );
      const html = renderToStaticMarkup(tree);
      if (!html.includes("o-btn--brand") || !html.includes("o-luz--brasa")) throw new Error("render incompleto");
      console.log("ok —", html.length, "bytes de HTML");
    `,
    resolveDir: root, loader: "jsx",
  },
  bundle: true, platform: "node", format: "esm", external: ["react", "react-dom", "react-dom/*"], write: false, jsx: "automatic",
  loader: { ".js": "jsx" },
});
const { writeFileSync, rmSync } = await import("node:fs");
const tmp = join(root, ".check-tmp.mjs");
writeFileSync(tmp, res.outputFiles[0].text);
try { await import(tmp); } finally { rmSync(tmp); }
