# 07 · Arquitetura proposta do sistema de movimento

Cinco camadas, tudo **CSS + JS puro (sem dependências)**, independente de marca e de design system.

1. **Tokens** (`motion.tokens.css`): `--ease-out: cubic-bezier(.22,1,.36,1)`, `--ease-inout: cubic-bezier(.76,0,.24,1)`, durações (`--dur-fast .25s`, `--dur-base .7s`, `--dur-slow 1s`, `--dur-hero 1.4s`), atrasos, `--stagger .08s`, desloc. (`--y-sm 12px`, `--y-md 24px`, `--y-lg 40px`), blur (4/6/8/10px), thresholds.
2. **Primitivas** (`motion.js`): `reveal()` (IntersectionObserver + classes), `splitText()`, `parallax()`, `marquee()`, `stickyScene()`. Cada uma lê `data-*`.
3. **Componentes interativos**: ArrowButton, ExpandList/Card, MediaSlider, HeaderBar.
4. **Templates de seção**: hero-media, section-header, card-grid, marquee-band, sticky-media, footer-wordmark.
5. **Configuração** (`motion.config.js`): tabela por seção (liga/desliga, ordem, valores), responsável por reduced-motion e breakpoints.

Regras: tudo anima só `transform`/`opacity`/`filter`; `will-change` só durante a animação; `prefers-reduced-motion` desliga; degrade sem JS (conteúdo visível).
