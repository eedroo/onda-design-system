# CLAUDE.md — onda-design-system

Pacote do design system da ONDA. Consumido por `eedroo/onda-landing` e `eedroo/onda-os`. Língua de trabalho: português europeu.

## Regras

- `tokens/tokens.json` é a fonte única. Depois de o alterar, correr `npm run check`. Nunca editar `src/css/tokens.css` à mão.
- Manter o formato de `tokens.json` (listas `{name, value, usage}`; cores `{dark, light}`; aliases `"{nome}"`). Todo o token tem `usage`.
- Os componentes leem só `var(--token)` e classes `o-*` / `t-*`. Nada de hex soltos nos componentes, exceto branco sobre Luz.
- Contraste mínimo 4.5:1 para texto (3:1 a partir de 24px) nos dois temas. `azul` puro não é cor de texto no tema escuro: usar `accent-text`.
- Uma Luz por peça; nunca gradiente sem grão. Anton só em maiúsculas e no máximo 6 palavras. Mono nunca em parágrafos.
- Logos e Farol: usar os SVGs de `assets/`, nunca redesenhar nem usar texto em Anton como logótipo. Para mudar a geometria, editar `scripts/farol.py` e regenerar.
- Mudanças cirúrgicas: alterar só o necessário, sem reescrever ficheiros inteiros.
- Antes de mudar a API de um componente, verificar os usos em `onda-landing` e `onda-os`. Mudança incompatível = versão minor nova (0.x) com nota no commit.
- Ver `docs/` para as regras de marca completas.
