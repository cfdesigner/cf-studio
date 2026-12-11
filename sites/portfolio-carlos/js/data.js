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
    email: "hello@your-domain.com", // placeholder — replace with the real address
    emailIsPlaceholder: true,
    socials: [
      { label: "Instagram", href: "#", placeholder: true },
      { label: "YouTube", href: "#", placeholder: true },
      { label: "Vimeo", href: "#", placeholder: true },
      { label: "LinkedIn", href: "#", placeholder: true },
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
    { title: "Project Title 01", description: "One-line brief: what the film was and what it needed to do.", services: ["Editing", "Color"], thumb: "", video: "", embed: "", link: "", placeholder: true },
    { title: "Project Title 02", description: "One-line brief: what the film was and what it needed to do.", services: ["Motion Graphics"], thumb: "", video: "", embed: "", link: "", placeholder: true },
    { title: "Project Title 03", description: "One-line brief: what the film was and what it needed to do.", services: ["2D Animation"], thumb: "", video: "", embed: "", link: "", placeholder: true },
    { title: "Project Title 04", description: "One-line brief: what the film was and what it needed to do.", services: ["3D Animation", "VFX"], thumb: "", video: "", embed: "", link: "", placeholder: true },
    { title: "Project Title 05", description: "One-line brief: what the film was and what it needed to do.", services: ["Editing", "Sound"], thumb: "", video: "", embed: "", link: "", placeholder: true },
    { title: "Project Title 06", description: "One-line brief: what the film was and what it needed to do.", services: ["Social Content"], thumb: "", video: "", embed: "", link: "", placeholder: true },
  ],

  // Band under the showreel (same idea as the Ruaria "faixa"): short facts, nothing invented.
  strip: ["Video Editing", "Motion Graphics", "2D & 3D Animation", "Visual Effects", "Visual Storytelling", "Social Media Content", "Based in Brazil", "Open to remote work"],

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
      ["Based in", "Brazil"],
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
    exp_kicker: "02 — Expertise", exp_title: "O que eu faço",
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
    { title: "Título do Projeto 01", description: "Resumo em uma linha: o que foi o filme e o que ele precisava cumprir.", services: ["Edição", "Cor"] },
    { title: "Título do Projeto 02", description: "Resumo em uma linha: o que foi o filme e o que ele precisava cumprir.", services: ["Motion Graphics"] },
    { title: "Título do Projeto 03", description: "Resumo em uma linha: o que foi o filme e o que ele precisava cumprir.", services: ["Animação 2D"] },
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
      ["Base", "Brasil"],
      ["Trabalho", "Remoto, para o mundo todo"],
      ["Disciplinas", "Edição · Motion · Animação"],
      ["Ferramentas", "[Marcador — adicionar softwares]"],
      ["Idiomas", "[Marcador — adicionar idiomas]"],
    ],
  },
};
