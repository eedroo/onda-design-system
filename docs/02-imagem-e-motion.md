# Imagem e motion

## Matéria (3D)

| Acabamento | Descrição | Quando |
| --- | --- | --- |
| Clay | Objetos foscos areia/branco, luz de estúdio suave, fundo `profundo` (`clay-icosaedro`, `clay-cacho`, `clay-torcido`, `clay-onda`) | Conceitos: método, sistema, ideia |
| Vidro holográfico | Metal iridescente que reflete azul, violeta, magenta e ciano (`vidro-blob`, `vidro-cacho`, `vidro-torcido`) | Tecnologia, IA, Onda OS |
| Blueprint | Malha wireframe hairline, em tinta ou areia (`wire-coracao`, `wire-esfera`, `wire-onda`) | Estratégia, planeamento; coração = comunidade e clientes |

Ficheiros em assets/materia (PNG transparente). Composição-assinatura: vidro sobre Luz com um wireframe areia atrás. Clay e vidro nunca na mesma peça.

Formas: torus torcido, onda sólida, esfera, coração (reservado a comunidade e clientes), barra de luz. Nunca personagens nem 3D cartoon.

## Fotografia

- Pessoas em luz baixa, recorte dramático, fundo escuro; tecnologia presente mas discreta.
- Tratamento monocromático tingido em Azul Onda/Ciano ou Brasa, contraste alto, grão `grain-subtle`.
- Movimento: desfoque, rasto de luz, glow bar a atravessar o rosto ou o objeto.
- Fio Analógico: conchas, pedra, areia, calçada de Lisboa, em luz natural, para mockups e bastidores.
- Cantos `radius-none` em editorial, `radius-card` em UI.
- Nunca stock genérico, cores naturais sem tratamento, sépia, ou dois tratamentos numa série.

## Motion

| Nome | Valor | Uso |
| --- | --- | --- |
| ease-maré | cubic-bezier(0.22, 1, 0.36, 1) | Entradas, hovers, revelações |
| ease-ressaca | cubic-bezier(0.65, 0, 0.35, 1) | Transições de página, loops |
| fast | 160ms | Hover, foco, toggles |
| base | 320ms | Cards, menus, toasts |
| slow | 640ms | Revelação de texto e imagem |
| ambient | 12–20s em loop | Deriva da Luz, Frequência, rotação 3D |

Disponíveis como `--ease-mare`, `--ease-ressaca`, `--dur-fast`, `--dur-base`, `--dur-slow` em `components/bundle.css`.

Comportamentos: headline revelada linha a linha por máscara (80ms entre linhas); Frequência a ondular sem parar; Luz a seguir o cursor com atraso no hero; Farol roda 90° em hover e loading; eco do wordmark em aberturas de vídeo. Com `prefers-reduced-motion`: sem loops nem parallax, revelações em fade de 160ms.
