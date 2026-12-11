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
