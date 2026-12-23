# CFDesigner: ficha de produção

Como ESTE design system faz cada coisa. O brand book (cores, voz, logo) está em `README.md`; aqui está o "como produzir".

**Identidade em uma linha:** cinema escuro, contido, com um único ponto de luz dourada (âmbar). Limpo e premium.

```ts
import {
  Legendas,
  LowerThird,
  CountUp,
  LogoOutro,
  colors,
  imagery,
} from "../design-systems/cfdesigner";
```

## Movimento (a personalidade)

- **Seco e cinematográfico.** Cortes secos ou fades de 200–300 ms. Entradas com desaceleração forte (expo-out) e, no máximo, um leve "back" no terceiro de nome. Nada elástico, nada saltitante.
- As curvas estão em `movimento.ts`. Os efeitos em `efeitos/` (guia: `docs/efeitos.md`).

## Transições

- `FlashCut` (clarão branco-gelo, 12 frames) e `LightLeak` (vazamento âmbar, ~1 s) **em cortes**. Nunca atrás de texto.
- `VeuDeLuz`: tela esbranquiçada que some (light leak elegante; escolha do dono no ep. 04).
- `VarreduraAmbar`: linha âmbar na transversal que revela a cena nova (mudança de etapa; escolha do dono no ep. 04).
- `WipeReveal` para revelar blocos; `BlurIn` para entradas suaves.
- `TextoAtras`: texto entrando atrás da pessoa recortada (veja Legendas).
- `TextoNoPlano`: texto preso a um plano rastreado do vídeo (parapeito, parede), entrando por trás de um objeto (árvore, pessoa). Aprovado pelo dono; guia em `docs/efeitos.md`.
- Um destaque âmbar por peça: não empilhe efeito âmbar com texto âmbar no mesmo instante.

## Legendas

- **Dia a dia (70–80% do vídeo):** Montserrat 700, branco gelo, **contorno preto fino, sem tarja/caixa/linha**; a palavra falada em âmbar. Quebra de linha balanceada.
- **Frase de efeito:** "Título de cinema": palavra-chave gigante em âmbar (Bebas), o resto pequeno em branco, fundo levemente escurecido, leve zoom. Só frases curtas e fortes. A palavra-chave é um número, se houver; senão a mais longa.
- **Posição:** acima dos ~24% de baixo (botões de Reels/Shorts).
- **Agrupamento** (`buildPages`): até 34 caracteres, 7 palavras, pausa de 550 ms.
- **Entrelinha 1,12** (escolha do dono, entre 1,25, 1,12 e 1,0): as linhas ficam mais próximas, mas as letras que descem (g, p, q, ç) ainda têm folga. Parâmetro `entrelinha`.
- **Frase de efeito atrás da pessoa** (`TextoAtras`, alternativa ao Título de cinema quando a pessoa está falando para a câmera): texto gigante em Bebas, branco gelo + uma palavra em âmbar, sobe de baixo para cima atrás da cabeça, com a pessoa recortada por cima. Guia em `docs/efeitos.md`; recorte em `tecnicas/recorte-pessoa/`. Aprovada pelo dono.
- Componente: `Legendas` (captions + punchLines aprovadas). As frases de efeito são sugeridas por `scripts/frases-de-efeito.mjs` e **sempre aprovadas pelo dono**.

## Terceiro de nome

`LowerThird`: rótulo pequeno em petróleo claro, nome em Bebas branco, fio âmbar que se desenha. Fica acima dos 26% de baixo.

## Números

`CountUp`: Bebas branco, sufixo em âmbar, para e pulsa de leve. Para números concretos (o brand book pede "48h", "30 segundos").

## Fecho

`LogoOutro`: logo metálico empilhado sobre void, grande. A assinatura embaixo é **minúscula, cinza e só com fade lento** (decisão do dono: o logo é o destaque).

## Gráficos (`graficos/`)

Vindos do vídeo de referência C01 e aprovados pelo dono. Todos em corte seco (aparecem de uma vez), sem animação de entrada.

- `ChecklistCard`: cartão escuro com borda dourada fina, chamada em Montserrat espaçada e itens em Bebas Neue com caixinha. Marcas `x` (riscado e apagado) e `check` (dourado) trocam num quadro só. Marque uns décimos de segundo ANTES da palavra dita.
- `ChecklistVertical`: versão em coluna do checklist, para vídeo/b-roll vertical (aprovada pelo dono no C02). Cartão escuro de cantos arredondados, borda dourada fina, **linha âmbar na lateral** e **perspectiva leve** (12° em X, 14° em Y) virada para o centro da imagem (sentido automático). Marque cada item uns 0,2 s antes da palavra. No `/efeitos checklist` (aprovado em 04/12/2026), exceção ao corte seco: `bounce`, `giro` e `animaCheck`. Posição por `esquerda`/`topo` (padrão: esquerda, no alto).
- `IconeRotulo`: quadrado escuro com ícone dourado (`cronometro` com ponteiro girando, `play`) e palavra em Bebas dourado. **Inclinado 25° em X e 25° em Y por padrão** (`inclinacao`, `inclinacaoY`); o sentido do Y é automático: a caixinha fica sempre virada para o centro da imagem.
- `PalavraRiscada`: chamada dourada pequena e palavra grande em Bebas branco com fio dourado.
- `TelaComRosto`: fundo preto, gravação de tela em cima e câmera embaixo em moldura arredondada.
- `EtiquetaRotulo`: etiqueta pequena (ícone de linha `celular`/`tripe`/`papel` + palavra em Bebas âmbar) em caixinha escura de borda dourada fina, inclinada e **virada para o centro** (sentido automático). Aparece em corte seco. Do vídeo "Um vídeo nasce aqui".
- `LinhaChamada`: anel tracejado que gira + linha fina que se desenha até um pontinho; liga um objeto à etiqueta. Cor branco gelo.
- `CantosVisor`: cantos finos de visor de câmera que se desenham em volta de uma área (ou do quadro todo).
- `SeloFlutuante`: selo pequeno e discreto que flutua embaixo da tela (texto espaçado entre fios bronze e losangos), por cima de todas as cenas. Ex.: "Making off".
- `LinhasDeSom` (**proposta do ep. 04, aguardando aprovação do dono**): caixinha semitransparente com uma faixa por camada de áudio (voz, ambiente, whoosh, impacto, tique) e uma linha de reprodução. Âmbar para efeitos, petróleo claro para voz e marcas. Fica ao lado do personagem, virada para o centro, nunca sobre o rosto. Props `trilha` e `alturaFaixa` deixam a caixinha mais esticada; `giroDe`/`giroAte` fazem ela girar no eixo vertical de um lado até o outro. Teste: composição `Ep04SomTeste`.
- `FechoSimples`: preto puro e logo horizontal branco pequeno (~36% da largura), com fade. É o fecho mais discreto; o `LogoOutro` continua sendo o fecho grande.

Regra do dono: **nenhum gráfico fica na frente do rosto de ninguém**; ajuste `topo`/`esquerda`.

## Fundos (`fundos/`)

Telas de fundo animadas para cenas sem foto/vídeo (passo a passo, explicações, frases, fecho): `FundoCF` com 6 variantes (`grade`, `orbitas`, `visor`, `timeline`, `losangos`, `pontos`). Preto `void` com traços finos em **bronze** (`#8a6a2a`), 15–55% de opacidade, movimento lento. **Uma variante diferente a cada cena**, nunca a mesma em todas. Aprovadas pelo dono. Guia e receita em `docs/fundos.md`; exemplo `CFDesigner-Fundos-Exemplo`.

## Carrossel (Instagram 4:5)

Aprovado pelo dono para carrosséis: **fundo branco** (`#ffffff`), **âmbar no lugar do petróleo** (blocos, círculos, fitas, marca-texto da palavra-chave, texto preto sobre o âmbar; nunca texto âmbar sobre branco), Montserrat 600 em frase normal para o título, Lato para apoio, Bebas só em palavras fantasma e fitas. Elementos (círculos, cartões inclinados, fitas, onda de som) **atravessam de um slide para o outro**: cada slide é uma janela de 1080 px sobre uma tela contínua de 8640 px. Logo em plaquinha preta sobre fundo claro. Fotos do dono recortadas com `rembg` (ver `producoes/carrossel-video-ia/`). Este uso de fundo claro vale só para carrossel.

## Título com letra de pincel (`TituloScript`)

Pedido pelo dono em 26/11/2026, a partir de uma referência de landing page: **mistura de letra quadrada (Montserrat 800) com uma palavra em letra de pincel**, bem junta e **sobrepondo a linha de cima**. A opção **A (Kaushan Script, âmbar sobre preto, com traço fino embaixo) é a preferida**; as outras duas valem como variações.

| Opção | Fonte | Fundo | Cor da palavra |
| --- | --- | --- | --- |
| **A (principal)** | Kaushan Script (`fontFamilies.script`) | preto cinema | âmbar, com traço fino |
| B | Yellowtail (`scriptFluida`) | âmbar | branca com sombra rígida preta (entrelinha mais fechada) |
| C | Damion (`scriptRedonda`) | branco | preta sobre faixa âmbar (marca-texto) |

```tsx
<TituloScript linha1="Quem dirige" prefixo="é" palavra="você." fonte="kaushan" fundo="preto" />
```

**Linguagem A (decisão do dono em 26/11/2026) é o padrão para capas, apresentações e storyboards novos:** fundo preto cinema, título `TituloScript` (branco + palavra de pincel em âmbar), losangos tom sobre tom, foto sobre círculo âmbar com anel fino de luz, botão em pílula âmbar, selos pequenos com losango e rodapé `@CFDESIGNER.OFICIAL`. Os padrões do componente (`fonte="kaushan"`, `fundo="preto"`) já são os da A.

Regra de cor: âmbar só sobre preto; sobre âmbar ou branco a palavra é preta ou branca (o componente escolhe sozinho pelo `fundo`). Uma palavra de pincel por título; frase curta. Exemplo: `CFDesigner-TituloScript` (variantes `a`, `b`, `c`).

## Vidro esfumaçado (cartões e chips)

Pedido do dono em 26/11/2026, **a partir de agora para algumas caixinhas** (chips, cartões de destaque, botões secundários, barra fixa): efeito de vidro embaçado com **preto misturado com âmbar** em degradê translúcido e uma **linha mínima de âmbar** no contorno.

```css
.glass{background:linear-gradient(135deg,rgba(11,12,14,.62),rgba(217,164,65,.26));
 backdrop-filter:blur(18px) saturate(140%);border:1px solid rgba(217,164,65,.6);
 box-shadow:inset 0 1px 0 rgba(255,255,255,.14),0 18px 40px -22px rgba(0,0,0,.7);color:#fff}
```

Variações: `amber` (âmbar mais forte, 135deg de âmbar .55 para preto .4) e `light` (branco .16 com âmbar .28). Só funciona onde há algo atrás para desfocar (foto, círculo âmbar, imagem de layout, conteúdo rolando). **Exceção à regra de "sem gradientes coloridos"**, decidida pelo dono: vale só para o vidro. Exemplo: `producoes/serie-conteudos-cfdesigner/ep05-ia-vs-tradicional/storyboard.html`.

## Imagem e foto

Fotos em luz baixa, 70% ou mais em sombra, vinheta preta até `void` onde há texto. Sem filtros coloridos. Retratos em `assets/imagery` (`imagery.*`).

## Proibido neste design system

Neon, gradientes coloridos (só vinheta preta), emoji em peças, barras de REC/timecode/fps (o `ReelFrame` tem `bars={false}` por padrão: assim fica), texto grande e chamativo no fim.

### O que evita cara de template

Peça genérica nasce de padrão aplicado sem decisão. Antes de mostrar, confira que o quadro não caiu em nenhum destes:

- **Tudo no mesmo peso:** texto grande, médio e pequeno com a mesma força. Sempre um elemento manda e o resto é apoio.
- **Tudo centralizado e simétrico por padrão:** posição escolhida pela cena (onde está o rosto, onde há espaço livre), não pelo centro do quadro.
- **Cartões e caixinhas todos do mesmo tamanho e no mesmo ritmo de entrada:** variar tamanho, ordem e tempo, dentro dos movimentos aprovados (bounce, saída rápida, wiggle sutil).
- **Ícone genérico de banco de ícones** só para "ilustrar" a palavra: usar só quando carrega informação.
- **Sombra e brilho padrão** em tudo: a profundidade vem do vidro esfumaçado e da vinheta, não de sombra aplicada em cada peça.
- **Entrada genérica de título** (aparece parada, sem intenção): usar as entradas aprovadas do banco de efeitos.
- **Fonte padrão do sistema ou fonte nova sem aprovação:** só as fontes da ficha.
- **Cor nova sem decisão:** não acrescentar cor fora da paleta da ficha para "dar vida".
- **Elemento sem função:** se tirar o elemento e a mensagem continua igual, tire.

## Exemplos que renderizam

`CFDesigner-Componentes` (quadro com tudo), `CFDesigner-Legendas-Exemplo`, `CFDesigner-Efeitos-Exemplo`, `CFDesigner-Graficos-Exemplo` (os 5 gráficos, usa imagens de apoio de `public/entrada/`), `CFDesigner-Fundos-Exemplo` (as 6 telas de fundo) e `CFDesigner-Icone-Inclinacao` (amostra da inclinação).

## Shorts 3D com personagem palito

Guia completo (roteiro, câmera, Three.js, personagem 2D; cenários em cores vivas, com legendas, transições e som do CFDesigner): `docs/guia-short-3d.md`. Exemplo que renderiza: `producoes/logica-torta-teste/`.
