# 02 · Inventário de animações

Curva padrão de **todo o site**: `cubic-bezier(0.22, 1, 0.36, 1)` (easeOutQuint suave). Exceção: `cubic-bezier(0.76, 0, 0.24, 1)` (easeInOutQuart) na troca de imagem do card. [F]

## A · Entrada (appear / scroll-reveal)
| ID | Elemento | Gatilho | Estado inicial → final | Duração | Atraso | Fonte |
|---|---|---|---|---|---|---|
| A1 | Chip "Crafted in-house" | carregamento | opacity 0.001, x −16 → 0 | 0,7 s | 0,1 s | [F] `__framerAppear` |
| A2 | Botão do hero | carregamento | opacity 0, y 16, scale .96 → normal | 0,7 s | 0,6 s | [F] |
| A3 | Botão de seção | viewport (threshold .2, uma vez) | opacity 0, y 16, scale .96 | 0,7 s | 0,15 / 0,25 s | [F] |
| A4 | Hero container | viewport | opacity 0 → 1 | 1,0 s | 0,1 s | [F] |
| A5 | Vídeo "New cars" | viewport | opacity 0, **scale 1,12 → 1** | 1,4 s | 0 | [F] |
| A6 | Wordmark do footer | viewport | opacity 0, y 120 → 0 | 1,1 s | 0 | [F] |
| A7 | Slideshow de cases | viewport | opacity 0, y 40 → 0 | 0,9 s | 0,1 s | [F] |
| A8 | Faixas de marquee | viewport | opacity 0, y 32 → 0 | 1,0 s | 0,15 s | [F] |
| A9 | Botão do menu (mobile) | carregamento | opacity 0, rotate 90°, scale .8 → normal | 0,4 s | 0 | [F] |
Thresholds usados: .15 (2×), .2 (7×), .3 (1×); `animateOnce: true` em todos. [F]

## B · Scroll
| ID | Efeito | Detalhe | Fonte |
|---|---|---|---|
| B1 | **Parallax** do container do hero (`speed 115`) e dos dois vídeos do hero (`speed 70`) | Movem-se em velocidade diferente do scroll. Fórmula exata do `speed` não confirmada. | [F] parâmetros; [I] fórmula |
| B2 | Header com fundo que aparece | `opacity 0` inicial, transição `0.3s` na mesma curva; gatilho = `scrollY` | [F] estilo; [I] limiar |
| B3 | "New cars" `position: sticky; top:0` | A seção fica presa enquanto o conteúdo seguinte sobe | [F] CSS |
| B4 | Âncoras `#hero/#services/...` | Navegação por hash | [F] |
Não há animação dirigida por scroll (scrub) além do parallax. [O/I]

## C · Tipografia
| ID | Efeito | Detalhe | Fonte |
|---|---|---|---|
| C1 | **Texto por letra com blur** | Cada letra é um `<span inline-block>`: início `opacity .001, blur(N px), translateY(Y)`; N/Y por nível: H1 10px/24px · H2 8px/20px · parágrafo 6px/12px · rótulo 4px/8px | [F] estado inicial no HTML |
| C2 | Palavras agrupadas em `white-space:nowrap` | Evita quebra no meio da palavra | [F] |
| C3 | Duração/stagger de C1 | **Não achado no HTML** (vive no runtime). Precisa observar em tela. | [I] |
| C4 | Links: hover troca cor/fundo em 0,2 s (mesma curva) | | [F] |

## D · Interativos
| ID | Efeito | Detalhe | Fonte |
|---|---|---|---|
| D1 | Botão primário: setas | Duas setas 20×20; no hover a seta A sai (−20,+20 / topo-direita) e a B entra de baixo-esquerda | [F] CSS `hover/pressed` |
| D2 | **Card de serviço: expansão** | Só ≥1200px com `hover:hover`: cada card `flex:1`, no hover `flex-grow: 2.4`, transição `0.7s` | [F] |
| D3 | Card: revelar texto | `grid-template-rows 0fr→1fr` (0,4 s, atraso 0,12 s); texto sobe 10px e perde blur 6px (0,25–0,3 s) | [F] |
| D4 | Card: bolinhas de cor | 3 botões 28px; borda ativa na cor de marca; entram com opacity/translateY 12px | [F] |
| D5 | Card: troca de imagem por cor | 3 imagens empilhadas; a ativa tem `clip-path: inset(0 0% 0 0)`, as outras `inset(0 100% 0 0)` e scale 1,1. Transições: clip-path 1 s (easeInOutQuart), scale 1,4 s, brightness 0,6 s | [F] |
| D6 | Card: entrada | IntersectionObserver threshold .2; opacity 0 / y 40 → 0 em 0,9 s; **cards que aparecem juntos (<150 ms) ganham +0,08 s cada** | [F] |
| D7 | Menu mobile abre/fecha | Variantes Phone / Phone-open | [F] variantes; [I] animação |

## E · Mídia
| ID | Efeito | Detalhe | Fonte |
|---|---|---|---|
| E1 | Vídeos: `loop muted playsinline preload=none` | Carregam sob demanda | [F] |
| E2 | Vídeo do hero com overlay `linear-gradient(#0009 0%, #00000073 45%, #000 92%)` | | [F] |
| E3 | Vídeo "New cars" com máscara `linear-gradient(#00000080 0%, #000000b3 20%, #000 65%)` | | [F] |
| E4 | Slideshow: perspectiva 1200 px, 4 slides repetidos ×4 (loop), setas e paginação (bolinhas 10 px) | Autoplay/intervalo exatos não verificados | [F] perspectiva; [I] resto |
| E5 | Vídeos pausam com `prefers-reduced-motion` | | [F] |

## F · Layout
| ID | Efeito | Fonte |
|---|---|---|
| F1 | **Marquee/ticker** (materiais; parceiros ×2 tamanhos) com máscara de borda `linear-gradient(90deg, transparent 0, #000 15–20%, #000 80–85%, transparent)` | [F] máscara; [I] velocidade |
| F2 | Wordmark gigante em SVG `foreignObject`, sobe 120px ao entrar | [F] |
| F3 | Grade de serviços: flex (desktop) → grid 2 col (tablet) → 1 col, linhas 420/360 px | [F] |
