/* Configuração do Motion Library. Carregue ANTES de motion.js.
   Tudo é opcional; o que faltar usa o padrão. */
window.MOTION_CONFIG = {
  threshold: 0.2,        // fatia visível para disparar a entrada
  once: true,            // anima só na primeira vez
  rootMargin: "0px 0px -5% 0px",
  staggerGroup: 0.08,    // atraso extra entre elementos que entram juntos (s)
  headerScroll: 24,      // px rolados para o fundo do cabeçalho aparecer
  parallax: true,        // desligue para zerar parallax em todas as páginas
  features: { reveal: true, split: true, marquee: true, expand: true, header: true, parallax: true }
};
