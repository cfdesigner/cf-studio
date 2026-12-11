# 04 · Catálogo de componentes (modelos neutros, sem a marca)

| Componente | Anatomia | Props de configuração (propostas) | Origem no site |
|---|---|---|---|
| **SectionHeader** | rótulo + título + texto | `label, title, text, align, reveal` | Services/Partners/Cases |
| **TextReveal** | divide em letras/palavras; entra com blur+y | `by:"letter"|"word"`, `blur`, `y`, `stagger`, `duration`, `once` | C1 |
| **Reveal** | envolve qualquer bloco | `from:{x,y,scale,opacity}`, `delay`, `duration`, `threshold`, `once` | A1–A9 |
| **ArrowButton** | rótulo + 2 setas que trocam no hover | `label, href, variant:"primary"|"ghost"` | D1 |
| **Marquee** | faixa infinita com máscara de borda | `items, separator, speed, gap, direction, pauseOnHover, mask` | F1 |
| **ExpandCard** | imagem + título + texto + variantes | `images[], title, text, swatches[], expandFactor` | D2–D6 |
| **ExpandList** | contêiner flex que dá espaço ao card em hover | `expandFactor, breakpoint` | D2 |
| **MediaSlider** | slides de vídeo em perspectiva, loop, setas, paginação | `slides, perspective, autoplay, interval, loop` | E4 |
| **HeroMedia** | vídeo de fundo + overlay + parallax | `src, srcMobile, overlay, parallaxSpeed` | E1–E2, B1 |
| **StickyScene** | seção presa com mídia + texto | `media, content, height` | B3 |
| **HeaderBar** | barra fixa; fundo aparece ao rolar | `threshold, blur, bg` | B2 |
| **Wordmark** | texto/SVG gigante que sobe ao entrar | `text, y, duration` | F2 |
