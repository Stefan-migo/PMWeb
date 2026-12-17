# Sanity: toggles «Mostrar» para todos los textos editables

Agrega un interruptor booleano «Mostrar · …» (activado por defecto) junto a cada campo de copy de Tatuajes, Escénico y Arte, para ocultar ese texto en la página sin borrar el contenido. Los ítems de listas (pasos, fotos, estilos, productos) se muestran u ocultan agregando o quitando el ítem.

## Specs

- **S1** — Pedido, literal: «ok existe la posibilidad de activar desactivar algunos textos? por ejemplo, un antetitulo, que quede vacio o agregarle un toggle button para mostrarlo o no.»
- **S2** — Alcance elegido por el usuario: «Todos los textos editables» («Cada campo de copy tendría su checkbox «Mostrar…». Ej.: títulos, bajadas, párrafos, botones, antetítulos.»).
- **S3** — Comportamiento: toggle activado + texto escrito → texto de Sanity; toggle activado + texto vacío/ausente → texto aprobado original (fallback); toggle desactivado → el texto no se muestra (queda vacío), aunque el campo tenga contenido.
- **S4** — Conservar: `DESIGN.md`, contenido en español, fallback estático y el contenido ya importado en Sanity.

## Tasks

- [x] T1 — Helper de schema (`copyField` + `withCopyToggles`), toggles en todos los documentos de copy (Tatuajes, Escénico, Arte y `trajectory`) y toggles de bloque para la historia de Sobre mí, el texto de Mi mirada de Escénico y el statement de Arte.
- [x] T2 — Loaders (`readCopyText`) que distinguen oculto (`""`) de ausente (`undefined`) y queries GROQ que traen los `show*`; componentes usando `??` y condiciones `!== undefined`.
- [x] T3 — Tests, verificación (unit, typecheck, lint, build, e2e) y documentación.

## Log

- L1 — Pedido original, literal: «ok existe la posibilidad de activar desactivar algunos textos? por ejemplo, un antetitulo, que quede vacio o agregarle un toggle button para mostrarlo o no.» y alcance elegido: «Todos los textos editables».
- L2 — Implementación: `app/_lib/content/copy-value.ts` (`toggleName`, `readCopyText`), `sanity/schemaTypes/helpers.ts` (`withCopyToggles` agrega `show<Field>` con `initialValue: true` después de cada `copyField`), aplicado a 14 schemas; bloque `aboutBody`/`statementBody`/`aboutStory` con `showAboutBody`/`showStatementBody`/`showAboutStory`; queries suman los `show*`; componentes pasan de `||` a `??` y de ternarios truthy a `!== undefined`.
- L3 — Evidencia: `npm run test:unit` 36 archivos / 229 tests; `npm run typecheck` exit 0; `npx eslint` sobre tocados 0 errores; `npm run build` exit 0; Playwright (arte, escénico, landing, tatuajes) 44/44.
