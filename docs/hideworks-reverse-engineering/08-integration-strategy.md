# 08 · Estratégia de integração (destino: Ruaria)

**Contexto do destino** [F, repo]: o site da Ruaria é HTML único por versão (`design-systems/ruaria/html/site-home-v3-noite.html`), com Anton/Outfit/Lexend, sem build e sem dependências. Regra do repositório: **não misturar design systems**; a biblioteca fica **sem marca**.

## Proposta (a aprovar na Etapa B)
- Local: `design-systems/ruaria/html/motion/` (`motion.tokens.css`, `motion.js`, `motion.config.js`, `README.md`) + página de demonstração `motion-demo.html`.
- Nada nos HTMLs atuais muda até você aprovar a ordem de aplicação.
- Mapeamento prioritário (cabe no escopo "sem scroll-driven pesado, sem sequência de imagens"):
  1. TextReveal (C1) nos títulos do hero e das seções.
  2. Reveal (A3, A7, A8) nas seções.
  3. ArrowButton (D1) nos CTAs.
  4. Marquee (F1) para faixa de patrocinadores/modalidades.
  5. ExpandList (D2–D6) para os serviços (pistas, projeto, obra).
  6. HeaderBar (B2) e parallax leve (B1) só se você quiser.
- Fora agora: slider em perspectiva, sticky scene (dependem de vídeo/foto real).

## Riscos
- Fotos do banco de imagens (provisórias) não sustentam efeitos de zoom grande.
- Letra por letra com blur pesa no mobile se usado em muitos textos: limitar a títulos.
