# Teste Lógica Torta (cores vivas, acabamento CFDesigner)

Abertura de 12,4 s do vídeo do bueiro, refeita em Remotion + Three.js. Guia: `design-systems/cfdesigner/docs/guia-short-3d.md`.

A narração vem do vídeo original do dono (já mixada com trilha e efeitos) e não vai para o Git: salvar os primeiros 12,4 s em `public/entrada/bueiro/voz.wav`.

```bash
npx remotion render producoes/logica-torta-teste/entrada.tsx LogicaTortaTesteBueiro out/teste-logica-torta-bueiro.mp4 --gl=angle --browser-executable=/opt/pw-browsers/chromium
```
