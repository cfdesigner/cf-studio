# Portfólio — Carlos Felipe Moura (site estático)

Site em HTML/CSS/JS puro, sem build: abra `index.html` ou publique a pasta em qualquer hospedagem (Netlify, Vercel, GitHub Pages).

- **Identidade:** tokens do design system CFDesigner (preto cinema, âmbar, Bebas Neue / Montserrat / Lato), com o movimento próprio traduzido para a web: `BlurIn` (entrada), `WipeReveal` (títulos), `LightLeak` (ao navegar entre seções) e `FlashCut` (ao abrir um vídeo). Respeita `prefers-reduced-motion`.
- **Conteúdo:** tudo em `js/data.js`. O que é marcador (`placeholder: true`) aparece com a etiqueta PLACEHOLDER. Nada de cliente, prêmio ou resultado inventado.
- **Vídeos:** `video` (arquivo), `embed` (YouTube/Vimeo) ou `link` (página externa) em cada projeto; o vídeo só carrega quando o visitante clica.
- **Cor de destaque:** âmbar do CFDesigner por padrão. Para o verde ácido do segundo briefing, troque `data-accent="amber"` por `data-accent="acid"` no `<html>` do `index.html`.
- Imagens vêm de `design-systems/cfdesigner/assets/imagery` (convertidas para WebP).
