---
name: efeitos
description: Banco de efeitos aprovados para Reels de pessoa falando (CFDesigner). Use quando o dono digitar /efeitos, pedir "holofote", "tela dividida", "legenda viva", "checklist" ou perguntar quais efeitos existem.
---

# Banco de efeitos (`/efeitos <nome>`)

Sem nome: liste o catálogo. Design system: CFDesigner. Componentes em `design-systems/cfdesigner/efeitos/`.

| Nome | Componente | O que faz | Precisa de |
| --- | --- | --- | --- |
| `holofote` | `Holofote` | fundo escurece, luz âmbar, texto gigante atrás da pessoa | vídeo 9:16, recorte, 1 ou 2 linhas de texto |
| `tela-dividida` | `TelaDividida` | cartões de vidro e título em cima, pessoa embaixo | vídeo 9:16, 1 a 3 imagens do dono, título curto |
| `legenda-viva` | `Legendas` (`components/`) | frase no peito com a palavra falada em âmbar | vídeo e tempos por palavra (skill `whisper`) |
| `checklist` | `ChecklistVertical` (`graficos/`) | cartão que entra com bounce, gira de leve no eixo Y e marca cada item | título curto e itens com os tempos da fala |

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

Cartões e título entram com bounce e saem em 0,2 s com quique; wiggle de posição bem leve (`wiggle` 4 px, lento). A palavra forte do título surge letra por letra (cerca de 0,5 s), subindo de leve, com o traço se desenhando. `sai` define o quadro em que tudo termina de sumir.

## Passos

1. Transcreva o vídeo (skill `whisper`) para marcar os tempos pela fala.
2. Proponha textos e imagens. Peça imagens ao dono quando faltar; não gere com IA paga.
3. `holofote`: recorte só o trecho, no mesmo fps da composição:
   `python3 scripts/recortar-video-rvm.py <video> public/entrada/pessoa-<nome> --modelo <rvm.onnx> --inicio S --duracao D --fps 30`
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
