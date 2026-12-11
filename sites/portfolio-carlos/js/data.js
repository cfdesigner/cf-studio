/* ============================================================
   CONTENT — the only file you need to edit to fill the portfolio.
   Every value marked "placeholder: true" shows a visible PLACEHOLDER tag.
   Remove the flag (or set it to false) once the real content is in.
   Nothing here is an invented client, award or achievement.
   ============================================================ */
window.PORTFOLIO = {
  person: {
    name: "Carlos Felipe Moura",
    role: "Video Editor · Motion Designer",
    email: "carlosfelipemoura@gmail.com",
    phone: "+55 48 99633-0054",
    emailIsPlaceholder: false,
    socials: [
      { label: "Instagram", href: "https://www.instagram.com/cfdesigner.oficial/" },
      { label: "YouTube", href: "https://www.youtube.com/@cfdesigner" },
      { label: "LinkedIn", href: "https://www.linkedin.com/in/cfmoura/" },
    ],
  },

  // Hero background: a still image now; set `video` to a short muted loop (mp4/webm); it plays at normal speed (change playbackRate in js/main.js for slow motion).
  hero: { image: "assets/img/hero-loop-poster.webp", video: "assets/hero-loop.mp4", placeholder: false },

  showreel: {
    // Set src to an .mp4/.webm (or a YouTube/Vimeo embed URL in `embed`) to go live.
    src: "",
    embed: "",
    poster: "assets/img/hero.webp",
    placeholder: true,
  },

  // Six project slots. Each supports: thumb, title, description, services, and
  // playback via `video` (self-hosted file), `embed` (YouTube/Vimeo URL) or `link` (external page).
  works: [
    { title: "Ônibus Elétrico", description: "Institutional film — electric bus.", services: ["Institutional"], thumb: "assets/img/proj-onibus.webp", thumbPos: "50% 50%", video: "", embed: "https://www.youtube.com/embed/OO3H7QyVMqA", link: "https://www.youtube.com/watch?v=OO3H7QyVMqA", placeholder: false },
    { title: "Arena Celta", description: "Vignette — Arena Celta.", services: ["Vignette"], thumb: "assets/img/proj-arena.webp", thumbPos: "50% 50%", video: "", embed: "https://www.youtube.com/embed/ODoEnSbDQ8o", link: "https://www.youtube.com/watch?v=ODoEnSbDQ8o", placeholder: false },
    { title: "O Segredo do Tempo", description: "Short film.", services: ["Short film"], thumb: "assets/img/proj-segredo.webp", thumbPos: "50% 47%", video: "", embed: "https://www.youtube.com/embed/gDluGrMdqJc", link: "https://www.youtube.com/watch?v=gDluGrMdqJc", placeholder: false },
    { title: "Project Title 04", description: "One-line brief: what the film was and what it needed to do.", services: ["3D Animation", "VFX"], thumb: "", video: "", embed: "", link: "", placeholder: true },
    { title: "Project Title 05", description: "One-line brief: what the film was and what it needed to do.", services: ["Editing", "Sound"], thumb: "", video: "", embed: "", link: "", placeholder: true },
    { title: "Project Title 06", description: "One-line brief: what the film was and what it needed to do.", services: ["Social Content"], thumb: "", video: "", embed: "", link: "", placeholder: true },
  ],

  // Band under the showreel (same idea as the Ruaria "faixa"): short facts, nothing invented.
  strip: ["Video Editing", "Motion Graphics", "2D & 3D Animation", "Visual Effects", "Visual Storytelling", "Social Media Content", "Based in Brazil", "Open to remote work"],

  // Card backgrounds (stills from your own material). pos = CSS background-position.
  expertiseImages: [
    { src: "assets/img/hero.webp", pos: "62% 50%" },
    { src: "assets/img/timeline.webp", pos: "50% 50%" },
    { src: "assets/img/exp-draw.webp", pos: "50% 40%" },
    { src: "assets/img/studio.webp", pos: "45% 50%" },
    { src: "assets/img/exp-book.webp", pos: "48% 20%" },
    { src: "assets/img/exp-laptop.webp", pos: "42% 30%" },
  ],

  expertise: [
    { title: "Cinematic Video Editing", text: "Rhythm, pacing and structure that keep a story moving from the first frame to the last cut." },
    { title: "Motion Graphics", text: "Titles, data and graphic systems that animate with intent and sit cleanly on the picture." },
    { title: "2D & 3D Animation", text: "Character, object and environment animation, from boards and style frames to final render." },
    { title: "Visual Effects", text: "Compositing, cleanup and invisible fixes that serve the shot instead of showing off." },
    { title: "Visual Storytelling", text: "Concept, script-to-screen thinking and visual language shaped around the message." },
    { title: "Social Media Content", text: "Vertical and short-form cuts built for retention, with hooks and captions that land." },
  ],

  about: {
    paragraphs: [
      "I'm Carlos Felipe Moura, a creative professional from Brazil working across audiovisual production, cinematic editing, animation and visual communication.",
      "My work sits where story and craft meet: shaping footage into a clear, emotional narrative, then giving it motion, texture and a distinct visual voice.",
      "I collaborate remotely with brands, agencies and creators, and I like projects where the idea is strong and the details are taken seriously.",
    ],
    facts: [
      ["Based in", "Florianópolis, Brazil"],
      ["Works", "Remote, worldwide"],
      ["Disciplines", "Editing · Motion · Animation"],
      ["Tools", "[Placeholder — add software]"],
      ["Languages", "[Placeholder — add languages]"],
    ],
  },
};

/* ============================================================
   PORTUGUESE (PT-BR) — shown when the visitor clicks "PT".
   English (above and in index.html) is the default language.
   ============================================================ */
window.PORTFOLIO_PT = {
  ui: {
    skip: "Pular para os trabalhos",
    nav_works: "Trabalhos", nav_exp: "Expertise", nav_about: "Sobre", nav_contact: "Contato",
    hero_kicker: "Carlos Felipe Moura · Brasil",
    h1: "Histórias visuais", h2: "Movimento", h3: "Impacto",
    hero_bg_tag: "Marcador · fundo da capa (aqui entra o loop em câmera lenta)",
    lead: "Sou Carlos Felipe Moura — Editor de Vídeo e Motion Designer, criando experiências visuais cinematográficas por meio de edição, animação e storytelling visual",
    cta_works: "Ver trabalhos selecionados", cta_project: "Iniciar um projeto",
    reel_tag: "Marcador · Vídeo do showreel", reel_cap: "Showreel", reel_hint: "Adicione seu reel em <code>js/data.js</code>",
    works_kicker: "01 — Trabalhos selecionados", works_title: "Trabalhos Selecionados",
    scroll: "Role ↓",
    exp_kicker: "02 — Expertise", exp_title: "O que eu faço",
    exp_intro: "Meu foco é ajudar criadores e marcas a emocionar, inspirar e conectar com o público através da edição",
    prev: "Anterior", next: "Próximo",
    about_kicker: "03 — Sobre", about_title: "Criativo do Brasil",
    portrait_tag: "Marcador · trocar pelo retrato final",
    contact_kicker: "04 — Contato", c1: "Vamos criar", c2: "algo incrível",
    avail: "Disponível para projetos freelance e colaborações remotas",
    mail_cta: "Iniciar uma conversa", top: "Voltar ao topo ↑",
    ph: "Marcador", ph_small: "marcador",
    ext: "Assistir em página externa ↗", play: "Reproduzir", svc: "Serviços prestados",
    soon: "Vídeo em breve",
    soon_txt: "Marcador — adicione um arquivo <code>video</code>, uma URL <code>embed</code> ou um <code>link</code> em <code>js/data.js</code>.",
    close: "Fechar vídeo", reel_play: "Reproduzir showreel",
  },
  works: [
    { title: "Ônibus Elétrico", description: "Filme institucional — ônibus elétrico.", services: ["Institucional"] },
    { title: "Arena Celta", description: "Vinheta — Arena Celta.", services: ["Vinheta"] },
    { title: "O Segredo do Tempo", description: "Curta-metragem.", services: ["Curta"] },
    { title: "Título do Projeto 04", description: "Resumo em uma linha: o que foi o filme e o que ele precisava cumprir.", services: ["Animação 3D", "VFX"] },
    { title: "Título do Projeto 05", description: "Resumo em uma linha: o que foi o filme e o que ele precisava cumprir.", services: ["Edição", "Som"] },
    { title: "Título do Projeto 06", description: "Resumo em uma linha: o que foi o filme e o que ele precisava cumprir.", services: ["Conteúdo para Redes"] },
  ],
  strip: ["Edição de Vídeo", "Motion Graphics", "Animação 2D e 3D", "Efeitos Visuais", "Storytelling Visual", "Conteúdo para Redes", "Do Brasil", "Aberto a trabalho remoto"],
  expertise: [
    { title: "Edição Cinematográfica", text: "Ritmo, cadência e estrutura que mantêm a história em movimento do primeiro ao último corte." },
    { title: "Motion Graphics", text: "Títulos, dados e sistemas gráficos que animam com intenção e assentam limpos sobre a imagem." },
    { title: "Animação 2D e 3D", text: "Animação de personagens, objetos e ambientes, do storyboard e style frames ao render final." },
    { title: "Efeitos Visuais", text: "Composição, limpeza e correções invisíveis que servem ao plano, sem chamar atenção para si." },
    { title: "Storytelling Visual", text: "Conceito, pensamento do roteiro à tela e linguagem visual moldada em torno da mensagem." },
    { title: "Conteúdo para Redes Sociais", text: "Cortes verticais e curtos pensados para retenção, com ganchos e legendas que funcionam." },
  ],
  about: {
    paragraphs: [
      "Sou Carlos Felipe Moura, profissional criativo do Brasil, atuando em produção audiovisual, edição cinematográfica, animação e comunicação visual.",
      "Meu trabalho fica onde história e ofício se encontram: transformar material bruto em uma narrativa clara e emocional, e depois dar a ele movimento, textura e uma voz visual própria.",
      "Colaboro remotamente com marcas, agências e criadores, e gosto de projetos em que a ideia é forte e os detalhes são levados a sério.",
    ],
    facts: [
      ["Base", "Florianópolis, Brasil"],
      ["Trabalho", "Remoto, para o mundo todo"],
      ["Disciplinas", "Edição · Motion · Animação"],
      ["Ferramentas", "[Marcador — adicionar softwares]"],
      ["Idiomas", "[Marcador — adicionar idiomas]"],
    ],
  },
};
