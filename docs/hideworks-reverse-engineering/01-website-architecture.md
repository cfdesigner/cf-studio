# 01 · Arquitetura do site de referência

> Etapa A (pesquisa). Nenhum código do projeto foi alterado. Classificação de cada achado:
> **[F]** verificado no fonte · **[O]** observado no site publicado · **[I]** inferido.

## Origem e plataforma
- Site publicado no Framer (`<meta generator="Framer 1683339">`, publicado em 02/11/2026). Uma página só (`routeId augiA20Il`), sem rotas internas. [F]
- O HTML vem pré-renderizado (SSR) e é "hidratado" por módulos JS em `framerusercontent.com/sites/<id>/`: `script_main`, `react`, `framer`, `motion`, `shared-lib` e o módulo da página. [F]
- **O movimento NÃO está no HTML/CSS**: está no runtime (motion/framer, ~550 KB) e em componentes de código da página. Por isso a biblioteca nova reimplementa o *comportamento* em CSS+JS puro, sem copiar o runtime. [F]
- Fontes: Sora (300–800, Fontshare) e Inter. Tokens de cor: vinho `#851b20`, vermelho `#c2363d`, preto, branco, branco 60%/8%/16%. [F]

## Estrutura da página (ordem no DOM)
| # | Seção | id / nome | Altura | Observações |
|---|---|---|---|---|
| 0 | Header fixo | `Header Background` + nav | 80 px | Fundo com `backdrop-filter: blur(16px)` + `#0000008c`; opacidade 0→1 por scroll [F: estilo; I: gatilho] |
| 1 | Hero | `#hero` | 100vh | Vídeo de fundo (desktop e mobile), overlay em degradê, chip "Crafted in-house" + ticker de materiais, H1, subtítulo, botão |
| 2 | Services | `#services` | auto | Rótulo, H2, texto, lista de 4 cards (imagem + 3 variações de cor), botão |
| 3 | Partners | `#partners` | auto | Rótulo, H2, 2 faixas de marquee (texto + ✦) |
| 4 | Cases | `#cases` | auto, fundo vinho | Rótulo, H2, texto, botão, slideshow vertical de 4 vídeos (333×578) |
| 5 | New Cars | `#new-cars` | 775 px, `position: sticky; top:0` | Vídeo + texto lado a lado (coluna no tablet/mobile) |
| 6 | Footer | `#footer` | auto | Links, contato, ícones sociais, wordmark gigante (SVG com `foreignObject`) |

## Breakpoints
`≥1200` desktop · `810–1199.98` tablet · `≤809.98` mobile. Variantes escondidas por classes `hidden-<hash>` (`display:none`). [F]
Nota: o conteúdo de texto aparece duplicado no DOM (uma cópia por breakpoint, "ssr-variant"). A biblioteca nova **não** deve replicar isso: usar CSS responsivo único.

## Dependências externas
`events.framer.com` (analytics), vídeos MP4 e imagens em `framerusercontent.com`, índice de busca JSON. [F]

## Dados (CMS Framer)
Vídeos do hero, "new cars", slides de cases e cards de serviço vêm de coleções CMS (handover data). Na biblioteca nova viram **props/configuração**. [F]
