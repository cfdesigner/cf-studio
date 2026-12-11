# 03 · Inventário de interações

| ID | Interação | Entrada | Resposta | Acessibilidade | Fonte |
|---|---|---|---|---|---|
| I1 | Botão primário/secundário | hover, pressed, foco (Tab) | Troca das duas setas (D1); `tabindex=0`; é `<a href="mailto:">` | Rótulo textual real | [F] |
| I2 | Link de nav | hover | Texto ganha fundo vinho e cor branca em 0,2 s; link atual em `#db4d54` | `aria-current` por hash [I] | [F] |
| I3 | Card de serviço | hover (mouse) | Expande 2,4× e revela descrição + cores (D2, D3) | Só com `(hover:hover)` e ≥1200px; em toque/tablet/mobile o texto fica sempre visível? [I] | [F] CSS |
| I4 | Bolinha de cor | clique | Troca a imagem com cortina horizontal (D5); `aria-label="Show color N"` | Botão nativo | [F] |
| I5 | Slideshow de cases | arrastar, setas, bolinhas | Slides em perspectiva; `cursor:grab`; `touch-action: pan-y` | Setas com `aria-label` Previous/Next; paginação `Scroll to page N` | [F] |
| I6 | Marquee | passar o mouse | Não confirmado se pausa | — | [I] |
| I7 | Menu mobile | toque | Abre painel vertical com os 4 links | botão sem rótulo textual (ponto de melhoria) | [F] estrutura |
| I8 | Ícones sociais | hover | `will-change: transform`; efeito de hover não achado | rótulos ocultos (`Accessible label`) | [F] |
| I9 | Âncoras | clique | Rola até a seção | — | [F] |

Ausentes (confirmado no HTML): cursor customizado, tilt magnético, scroll horizontal, scrub, preloader.
