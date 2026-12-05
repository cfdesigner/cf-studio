---
name: efeitos
description: Banco de efeitos aprovados para Reels de pessoa falando (CFDesigner). Use quando o dono digitar /efeitos, pedir "linha do tempo", "título gigante", "órbita", "holofote", "tela dividida", "legenda viva", "checklist" ou perguntar quais efeitos existem.
---

# Banco de efeitos (`/efeitos <nome>`)

Sem nome: liste o catálogo. Design system: CFDesigner. Componentes em `design-systems/cfdesigner/efeitos/`.

**Banco fechado pelo dono em 05/12/2026 com 20 efeitos.** Não propor efeitos novos nem retomar o `palavra-chave` sem ele pedir.

| Nome | Componente | O que faz | Precisa de |
| --- | --- | --- | --- |
| `holofote` | `Holofote` | fundo escurece, luz âmbar, texto gigante atrás da pessoa subindo com bounce | vídeo 9:16, recorte, 1 ou 2 linhas de texto |
| `tela-dividida` | `TelaDividida` | cartões de vidro e título em cima, pessoa embaixo | vídeo 9:16, 1 a 3 imagens do dono, título curto |
| `legenda-viva` | `Legendas` (`components/`) | frase no peito com a palavra falada em âmbar | vídeo e tempos por palavra (skill `whisper`) |
| `checklist` | `ChecklistVertical` (`graficos/`) | cartão que entra com bounce, gira de leve no eixo Y e marca cada item | título curto e itens com os tempos da fala |
| `orbita-1` | `Orbita` | um anel organizado de 8 vídeos girando em volta da pessoa, na frente e atrás do corpo | corpo inteiro com espaço dos lados, recorte, 8 clipes do dono |
| `orbita-2` | `Orbita solta` | 13 vídeos soltos em três alturas (ombros, cintura, pernas) | o mesmo, 8 a 13 clipes |
| `titulo-gigante` | `TituloGigante` | duas palavras enormes: uma atrás da pessoa, outra na frente sobre o peito, sem escurecer | vídeo 9:16, recorte, 2 palavras curtas |
| `linha-do-tempo-1` | `LinhaDoTempo1` | painel no peito com três passos; a linha âmbar avança e acende cada um | título curto por passo e os tempos da fala |
| `linha-do-tempo-2` | `LinhaDoTempo2` | a pessoa recortada na frente de uma página de editor com a timeline rodando | vídeo 9:16, recorte, imagens e clipes do dono, 3 palavras |
| `widgets-de-vidro` | `WidgetsDeVidro` | três cartões de vidro com imagens: dois atrás da pessoa, no topo, e um no peito | vídeo 9:16, recorte, 7 imagens do dono, 3 palavras |
| `documentario` | `Documentario` | faixas de cinema, cor de filme, capítulo e cortes para outras cenas enquanto a voz continua | vídeo 9:16, clipes 9:16 do dono, título do capítulo |
| `papelaria` | `Papelaria` | mural de papel kraft, a pessoa com borda de adesivo e recortes colados | vídeo 9:16, recorte, 5 imagens do dono, 3 palavras |
| `telas-flutuando` | `TelasFlutuando` | o quarto escurece e telas com vídeos pairam em 3D atrás da pessoa; palavra grande no peito | vídeo 9:16, recorte, 7 clipes do dono, 3 palavras |
| `interface` | `InterfaceApp` | app genérico no peito: a pergunta é digitada, clica em enviar e as respostas aparecem | vídeo 9:16, pergunta curta, 3 respostas com imagem |
| `titulo-laranja` | `TituloLaranja` | títulos dourados no peito e caixinhas laranja empilhando | vídeo 9:16, 2 títulos curtos, 3 palavras |
| `moldura` | `Moldura` | o vídeo recua para uma moldura sobre o fundo em grade, com textos fora dela | vídeo 9:16, 2 títulos curtos, 3 palavras |
| `cartao-creme` | `CartaoCreme` | destaque: tela creme e a pessoa saltando para fora de um cartão | vídeo 9:16, recorte do vídeo inteiro, 2 títulos, legenda com tempos |
| `mapa` | `Mapa` | cena de mapa real com zoom do estado até a cidade, sobre a fala | vídeo 9:16, mapa gerado, título curto, nome do estado e da cidade |
| `barra-de-envio` | `BarraDeEnvio` | barra que digita e envia, e gráfico que sobe a cada palavra | vídeo 9:16, frase curta, 3 palavras |
| `cartoes` | `Cartoes` | leque de três cartões que gira a cada palavra, número e pincel no alto | vídeo 9:16, 3 palavras, ícones ou fotos |

### `titulo-laranja` (aprovado em 04/12/2026)

Abertura com linha pequena branca e palavra grande **em dourado** (nunca branca); depois uma caixinha por palavra. Escolhas do dono: letra branca só nas caixinhas, borda branca fina (3 px), cantos bem pouco arredondados (14 px), entrada com o mesmo bounce dos outros e wiggle quase imperceptível (4 px, igual à tela dividida). Os títulos substituem a legenda. Modelo: `producoes/efeitos-titulo-laranja/`.

### `moldura` (aprovado em 04/12/2026)

O vídeo recua com bounce para uma moldura branca fina (cantos suaves, wiggle de 4 px); títulos em cima, uma palavra por vez embaixo com marcador de progresso; volta à tela cheia quando a última palavra termina (a palavra some antes de o vídeo crescer). Escolha do dono: **um só fundo do começo ao fim** (`FundoCF` `grade`, intensidade 1,8), sem troca de fundo e sem o próprio vídeo desfocado atrás. Neste efeito isso vale no lugar da regra de variar o fundo por cena. Modelo: `producoes/efeitos-moldura/`.

### `cartao-creme` (aprovado em 05/12/2026)

Uso, nas palavras do dono: como a identidade é sempre preta, o creme serve para **dar destaque a algo importante**, para saltar na tela. Não usar como visual padrão. Elementos da marca: título em Montserrat com a palavra de pincel sobre marca-texto âmbar, losangos, legenda com a palavra falada em âmbar, borda dourada. O dono achou o **recorte mal feito** nesta versão: antes de usar em peça final, refinar o recorte e conferir o cabelo em movimento. Modelo: `producoes/efeitos-creme/`. Ajuste de 05/12/2026: sem selo; título grande, centralizado entre o topo da tela e a caixa, com a entrada descrita em "Entrada de título".

### `mapa` (aprovado em 05/12/2026)

A cena substitui a pessoa enquanto a voz continua: fundo preto em grade, título grande centralizado entre o topo e o cartão, mapa com borda dourada, zoom da região até a cidade. Sem selo com o @. Para outro lugar, gerar novo mapa com `producoes/efeitos-mapa/gerar-mapa.py`. Modelo: `producoes/efeitos-mapa/`.

### Entrada de título (pedido do dono, 05/12/2026)

Não usar a entrada genérica (bloco só aparecendo com escala): o dono acha monótono e parado. Fazer como na tela dividida e no mapa: a linha de cima aparece primeiro, a de baixo sobe letra por letra com o traço se desenhando, e o título fica com o wiggle sutil. Título grande, centralizado no espaço livre acima do cartão.

### `barra-de-envio` (aprovado em 05/12/2026)

O vídeo desce (sem recorte) e abre espaço acima da cabeça: barra de vidro esfumaçado digita a frase, o botão de enviar é apertado e abre o painel com um ponto do gráfico a cada palavra; volta ao normal no fim da última. Modelo: `producoes/efeitos-barra/`.

### `cartoes` (aprovado em 05/12/2026)

Fundo creme com losangos; o vídeo desce para uma caixa com borda dourada, número grande e palavra em pincel (sobe letra por letra) e leque de três cartões: o da palavra falada vem para a frente. Cada cartão aceita ícone (`ICONES_CARTAO` ou desenho próprio) ou foto (`imagem`, com `foco`). Sem legenda: os cartões já mostram as palavras. As duas versões (ícones e fotos) foram aprovadas; na foto, assunto no centro, porque o cartão é quase quadrado (composições `Cartoes` e `CartoesFotos`). Modelo: `producoes/efeitos-cartoes/`.

### `interface` (aprovado em 04/12/2026)

A digitação substitui a legenda da abertura; clique em enviar antes de "três coisas"; um item por palavra, com miniatura e visto. Sem marca de app real. A janela tem a base a 190 px do fim, abaixo do queixo (confira a cada vídeo). Sai assim que a última palavra termina. Modelo: `producoes/efeitos-interface/`.

### `telas-flutuando` (aprovado em 04/12/2026)

Quatro telas pequenas de fundo nas bordas e três grandes (esquerda, direita, alto) que entram e acendem em âmbar com cada palavra; todas viradas para o centro, flutuando de leve. Palavra grande no peito, abaixo do queixo. Sai assim que a última palavra termina. Clipes 400x580 mudos (os mesmos da órbita). Modelo: `producoes/efeitos-telas/`.

### `papelaria` (aprovado em 04/12/2026)

Polaroid e papel rasgado com fita no topo, tira de 3 fotos no peito; cada um "bate" na parede e treme de leve. Pedido do dono: fita só no que está colado na parede, **nunca no que está na frente da pessoa**. Letra de pincel, minúsculas. Sai assim que a última palavra termina. Modelo: `producoes/efeitos-papelaria/`.

### `documentario` (aprovado em 04/12/2026)

Para contar uma história mostrando exemplos. As faixas fecham (240 em cima, 420 embaixo) com o `FundoCF` em grade, intensidade 1,8 (pedido do dono em 05/12/2026: não usar preto liso), capítulo na de cima, legenda na de baixo; um corte por palavra, numerado. Pedido do dono: assim que a última palavra termina, voltar na hora para a pessoa e abrir as faixas (`sai` = fim da fala, medido no áudio); cor e aproximação voltam ao normal junto. Modelo: `producoes/efeitos-documentario/`.

### `widgets-de-vidro` (aprovado em 04/12/2026)

Um cartão por palavra, entrando pouco antes dela, com bounce e flutuação bem leve, inclinados para o centro; saem juntos em 0,2 s. Referência (esquerda, 3 imagens) e direção (direita, imagem numa grade de câmera) ficam atrás da pessoa, acima da cabeça; consistência (3 cenas do mesmo personagem com visto) fica no peito. Confira cabeça e queixo a cada vídeo. A legenda sai antes do primeiro cartão. Modelo: `producoes/efeitos-widgets/`.

### `linha-do-tempo-2` (aprovada em 04/12/2026)

O quarto é trocado por uma página de editor genérica (sem marca de programa real, sem timecode): biblioteca, monitor, ajustes e trilhas. A pessoa fica na frente, recortada, e desce 400 px para as palavras aparecerem acima da cabeça. No monitor entra um personagem por palavra (nunca o rosto do dono repetido). Entra com bounce depois da frase de abertura e volta ao vídeo normal no fim; sem legenda enquanto o editor estiver na tela.

Preparo: recorte desde 3 quadros antes da entrada; aperte o alfa para tirar o halo do cabelo (`alfa = (alfa - 50) * 255 / 185`); monitor 600x400 a 30 fps com um corte por palavra; miniaturas do monitor a cada 10 quadros; 8 imagens para a biblioteca; volume da voz a 50 valores por segundo (`onda.json`). Modelo: `producoes/efeitos-linha/LinhaEditor.tsx`.

### `linha-do-tempo-1` (aprovada em 04/12/2026)

Entra com bounce depois da frase de abertura, acende cada passo pouco antes da palavra e sai em 0,2 s. Sem legenda enquanto o painel estiver na tela. Fica no peito (`topo={1330}`; confira o queixo). Modelo: `producoes/efeitos-linha/`.

### `titulo-gigante` (aprovado em 04/12/2026)

Palavra branca atrás, acima da cabeça; palavra âmbar na frente, sempre abaixo do queixo (confira o acento). Sobem com bounce, uma depois da outra, e saem em 0,2 s; ficam cerca de 1 s. A legenda para antes e só volta depois que a saída termina (sai + 6 quadros). Valores aprovados (selfie): atrás `tamanho 660, topo 70`; frente `tamanho 500, topo 1370`. Modelo: `producoes/efeitos-titulo/`.

### `orbita-1` e `orbita-2` (aprovados em 04/12/2026)

O primeiro cartão nasce entre as mãos, voa para a órbita e os outros entram com bounce; saem rápido com quique. Nunca na frente do rosto: confira `cx`/`cy` das filas e `nasMaos` contra o enquadramento (os valores aprovados são para pessoa em pé, centro em x≈390, rosto em y 480 a 640). Pedir ao dono: corpo inteiro, espaço dos lados, fundo claro e liso, e de preferência um gesto de mãos abertas. Clipes: cortar para 400x580, cerca de 6,5 s, mudos. Recorte com `recortar-video-rvm.py --downsample 0.2`. Modelo: `producoes/efeitos-orbita/` (`Orbita1`, `Orbita2`). Título que acompanha: `TituloDiagonal` (`components/`), duas linhas retas e a palavra de pincel âmbar na diagonal sobre o fim da segunda, letra por letra, acima da cabeça.

### `checklist` (aprovado em 04/12/2026): sempre com `giro={[4, 26]} animaCheck bounce`

Entrada em mola, saída rápida (0,2 s) com quique leve. Marque cada item pouco antes da palavra. Tire a legenda enquanto o cartão estiver na tela. Posição aprovada em vídeo selfie: `esquerda={70} topo={1225} escala={0.95}` (confira o rosto a cada vídeo; a base pode entrar na área dos botões do Reels).

```tsx
<Sequence durationInFrames={87}><Legendas captions={captions} /></Sequence>
<Sequence from={87} durationInFrames={118}>
  <ChecklistVertical titulo="Três coisas" durationInFrames={118} esquerda={70} topo={1225} escala={0.95}
    giro={[4, 26]} animaCheck bounce
    itens={[{ texto: "Referência", marcaEmMs: 250 }, { texto: "Direção", marcaEmMs: 1150 }, { texto: "Consistência", marcaEmMs: 1950 }]} />
</Sequence>
```

### `tela-dividida` (refinada em 04/12/2026)

Os cartões aceitam imagem ou vídeo (`{ src, video: true, trimBefore, entra }`: toca mudo a partir de `entra`). Cartões e título entram com bounce e saem em 0,2 s com quique; wiggle de posição bem leve (`wiggle` 4 px, lento). A palavra forte do título surge letra por letra (cerca de 0,5 s), subindo de leve, com o traço se desenhando. `sai` define o quadro em que tudo termina de sumir.

### `holofote` (refinado e aprovado em 04/12/2026)

As linhas sobem de baixo para cima, uma depois da outra, cada uma com o seu bounce (sem scale na entrada); a de baixo empurra a de cima no pico, sem sobrepor. Saída em 0,2 s com um quique. Recorte: `scripts/recortar-video-rvm.py` com `rvm_resnet50_fp32.onnx` (releases do RobustVideoMatting no GitHub), em 4K, no mesmo fps da composição. Boné ou objeto contra fundo parecido pode pedir retoque manual; peça ao dono um fundo liso que contraste. Vídeo completo com os 4 efeitos: `producoes/efeitos-reel-01/`.

### `legenda-viva` (aprovada em 04/12/2026)

Usar em toda a fala. Não repetir o que já está grande na tela (texto do holofote, título da tela dividida, itens do checklist). Na tela dividida, a legenda vai no vão entre os cartões e o vídeo (`<AbsoluteFill style={{ transform: "translateY(-30%)" }}>`) e sai quando o título entra.

## Vídeo completo com os efeitos (aprovado em 04/12/2026)

Modelo pronto: `producoes/efeitos-reel-01/EfeitosReel01.tsx` (holofote → tela dividida → legenda viva → checklist, 12 s).

- Tudo a 30 fps: converta cada take para 30 fps e o recorte também (mesmo filtro `fps=30`).
- Nivele a voz de cada take em -14 LUFS (`loudnorm`) antes de montar, com fade de 20 ms nas pontas; passe `loudnorm` de novo no vídeo final.
- Corte seco entre takes. Sem efeitos sonoros, a menos que o dono peça.

## Passos

1. Transcreva o vídeo (skill `whisper`) para marcar os tempos pela fala.
2. Proponha textos e imagens. Peça imagens ao dono quando faltar; não gere com IA paga.
3. `holofote`: recorte só o trecho, no mesmo fps da composição:
   `python3 scripts/recortar-video-rvm.py <video> public/entrada/pessoa-<nome> --modelo <rvm_resnet50_fp32.onnx> --inicio S --duracao D --fps 30`
4. Monte a composição em `producoes/<nome>/`, 1080x1920, com o áudio original em `<Audio>`.
5. Confira quadros: nada na frente do rosto; texto legível acima da cabeça (`fundoPct`); rosto inteiro na moldura (`sobeVideo`).
6. Mostre uma amostra curta e espere aprovação antes do vídeo todo.

## Regras

- Texto sem ponto final; um destaque âmbar por vez; sem neon.
- Efeito novo só entra neste catálogo depois de aprovado pelo dono.

## Exemplo

```tsx
<Sequence durationInFrames={66}>
  <Holofote video={v} pessoa="entrada/pessoa-x" quadros={150} entra={25}
    linhas={[[{ texto: "SEMPRE", tamanho: 140 }], [{ texto: "OBSERVANDO", tamanho: 250, cor: colors.cinema.amber }]]} />
</Sequence>
<Sequence from={66}>
  <TelaDividida video={v} inicio={66} cartoes={[{ src: a, entra: 2 }, { src: b, entra: 15 }, { src: c, entra: 28 }]}
    titulo={{ linha1: "alimentando a", palavra: "criatividade", entra: 38 }} />
</Sequence>
```
