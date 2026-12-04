---
name: efeitos
description: Banco de efeitos aprovados para Reels de pessoa falando (CFDesigner). Use quando o dono digitar /efeitos, pedir "holofote", "tela dividida" ou perguntar quais efeitos existem.
---

# Banco de efeitos (`/efeitos <nome>`)

Sem nome: liste o catálogo. Design system: CFDesigner. Componentes em `design-systems/cfdesigner/efeitos/`.

| Nome | Componente | O que faz | Precisa de |
| --- | --- | --- | --- |
| `holofote` | `Holofote` | fundo escurece, luz âmbar, texto gigante atrás da pessoa | vídeo 9:16, recorte, 1 ou 2 linhas de texto |
| `tela-dividida` | `TelaDividida` | cartões de vidro e título em cima, pessoa embaixo | vídeo 9:16, 1 a 3 imagens do dono, título curto |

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
