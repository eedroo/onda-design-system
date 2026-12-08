# ONDA

Design system da ONDA, agência de marketing digital e automação com IA sediada em Lisboa. Evolui a identidade antiga (wordmark condensado, estrela, grelha, wireframe, mono) com luz, gradiente com grão, fotografia cinematográfica e contraste editorial. Fonte de verdade: o documento "ONDA — Brand Book & Brief do Design System".

## Conceito: Estrutura + Onda

A ONDA junta duas forças, e cada peça deve mostrar as duas.

| Camada | Representa | Elementos | Tokens e classes |
| --- | --- | --- | --- |
| Estrutura | Método, dados, tecnologia, Onda OS | Grelha, hairlines, Blueprint (wireframe), Etiqueta mono, Seta ↘ | `grid`, `border`, `t-meta`, `.o-grelha` |
| Onda | Criatividade, emoção, resultado | Luz (gradiente com grão), Frequência, Matéria 3D (clay e vidro holográfico), fotografia com movimento | `.o-luz--mare`, `--iridescente`, `--brasa`, `--abismo`; assets/materia |
| Farol | A marca como guia | Estrela de 4 pontas redesenhada | assets/Farol |

**Frase-tese:** Estratégia é estrutura. Criatividade é onda.

**Regra de ouro:** só Estrutura fica fria; só Onda fica genérica. A singularidade está na mistura: um wireframe sobre luz, uma legenda mono sobre um gradiente, Anton pesado ao lado de Inter Tight 300.

**Teste rápido:** tapando o logótipo, a peça ainda é reconhecível como ONDA? Se não, falta Farol, Frequência, Etiqueta mono ou o contraste pesado/fino.

## Voz

Um estúdio criativo com cabeça de engenheiro: confiante, direto, técnico, com irreverência pontual. Português europeu, sempre "tu" (nunca misturar com "você"). Inglês só para termos de mercado.

- Headlines de 2 a 6 palavras, podem partir-se em degrau: "Marcas que / fazem onda."
- Meta em mono maiúsculas: "CASE 004 — LISBOA — 20 / 26".
- No máximo um trocadilho com "onda" por peça; nunca na headline principal do site.
- Assinatura de campanha: #TUDO_É_ONDA.
- Exemplos: "Menos posts. Mais crescimento." · "Do briefing ao resultado, sem ruído."

| É | Não é |
| --- | --- |
| Resultados com números ("+214% de leads") | Vago ("soluções 360º") |
| Frases curtas, imperativo | Jargão de agência |
| Humor seco, provocação pontual | Palavrão gratuito, piada forçada |

## Cor

O tema **Profundo (escuro)** é o principal; **Areia (claro)** é a memória da ID antiga (papel creme + grelha). Use sempre os tokens semânticos (`bg`, `fg`, `fg-muted`, `surface`, `border`, `accent`…); os primitivos (`azul`, `sinal`…) só em gradientes, dados e destaques.

- **Azul Onda** (`azul` #2340FF) é a cor de marca: ação, foco, uma palavra em destaque. Como texto no escuro usa `accent-text` (#8FA0FF), porque o azul puro sobre Profundo dá só 3.1:1.
- **Sinal** (`sinal` #FF4D1F): destaque quente pontual, máx. 3% da área.
- **Violeta, Magenta, Ciano**: só dentro de gradientes e 3D, nunca blocos sólidos.
- Proporções por peça: escuro = 70% `bg`, 15% `fg`, 10% Luz, ≤5% `azul` sólido. Claro = 70% `areia`, 20% `tinta`, 10% acento ou Luz.
- Contraste: texto ≥4.5:1 (3:1 a partir de 24px). Pares verificados: `fg`/`bg` 17.2:1 e 15.9:1, `fg-muted`/`bg` 6.2:1 e 5.9:1, `on-accent`/`accent` 6.5:1, `sinal`/`profundo` 6.0:1.

## Tipografia

Quatro vozes Google Fonts, papéis fixos. Máx. 3 famílias por peça.

| Família | Papel | Estilos |
| --- | --- | --- |
| Anton | Impacto (herança do wordmark) | `t-impact` — sempre maiúsculas, máx. 6 palavras |
| Inter Tight | Editorial fino + toda a UI | `t-display`, `t-h1`…`t-h4`, `t-stat`, `t-body-lg`, `t-body`, `t-small` |
| JetBrains Mono | Camada de código | `t-meta` (maiúsculas, +0.08em), `t-code` |
| Instrument Serif | Acento expressivo | `t-accent` — 1 a 3 palavras em itálico dentro de uma headline |

Combinações-assinatura: uma palavra em Anton + o resto em Inter Tight 300; headline Inter Tight 300 com uma palavra em Instrument Serif itálico em `accent-text`; meta mono nos quatro cantos. Mobile: `t-impact`, `t-display`, `t-h1` a 50%; `t-h2` a 70%. Nunca mono em parágrafos; nunca corpo abaixo de 14px.

Carregar: `https://fonts.googleapis.com/css2?family=Anton&family=Inter+Tight:wght@300;400;500;600&family=JetBrains+Mono:wght@400;500&family=Instrument+Serif:ital@0;1&display=swap` (já incluído em `components/bundle.css`).

## Espaço, grelha e forma

- Espaçamento base 4px: `space-1` (4) a `space-11` (192). Cards `space-6`; entre secções `space-10`–`space-11`.
- Grelha: 12 colunas desktop (medianiz 24, margem 64, máx. 1440), 8 tablet, 4 mobile; post 4:5 com 6 colunas; módulo visual da Grelha 64px.
- Raios: `radius-none` editorial, `radius-input` 8, `radius-sm` 16, `radius-card` 24, `radius-pill` botões e chips.
- Bordas são hairlines (`border`, 1px). Sombra só `shadow-card` em hover. Vidro: `surface-glass` + `blur-glass` + `border`.
- Layouts editoriais e assimétricos: headline em degrau, composição de cantos, índice entre hairlines, stats laterais, palavra Anton a sangrar. Texto sempre alinhado à esquerda.

## Iconografia

O Farol é o único ícone de marca. Ícones de UI: traço 1.5px, cantos retos, sem preenchimento, no tamanho do texto que acompanham (Lucide ou Phosphor em peso "light" são compatíveis). A Seta ↘ (carácter U+2198 em JetBrains Mono) marca CTAs e links de canto. Nunca emojis, nunca estrelas ✨ de terceiros.

## Usar os componentes

Os componentes são HTML + CSS (`components/bundle.css`, classes `o-*`) que leem só tokens. Envolver a página em `.o-root` e marcar o tema com `data-theme="dark"` ou `"light"`. Ver cada componente para regras e estados.
