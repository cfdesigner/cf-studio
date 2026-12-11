(() => {
  const D = window.PORTFOLIO, $ = (s, r = document) => r.querySelector(s);
  const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z"/></svg>';

  /* ---- reusable components ---- */
  const Card = (w, i) => {
    const n = String(i + 1).padStart(2, "0");
    const playable = w.video || w.embed || w.link || true; // always opens the player (placeholder state included)
    const li = el("li", "card reveal");
    li.dataset.fx = "blur"; li.style.transitionDelay = (i % 3) * 0.1 + "s";
    li.innerHTML = `
      <button class="thumb" type="button" aria-label="Play ${esc(w.title)}">
        ${w.thumb ? `<img src="${esc(w.thumb)}" alt="${esc(w.title)} thumbnail" width="1280" height="720" loading="lazy" decoding="async">`
                  : `<div class="ph" aria-hidden="true"><b>${n}</b></div>`}
        ${w.placeholder ? '<span class="tag">Placeholder</span>' : ""}
        <span class="mini-play">${PLAY}</span>
      </button>
      <div class="card-body">
        <h3>${esc(w.title)}</h3>
        <p>${esc(w.description)}</p>
        <ul class="svc" aria-label="Services provided">${w.services.map(s => `<li>${esc(s)}</li>`).join("")}</ul>
        ${w.link ? `<a class="ext" href="${esc(w.link)}" target="_blank" rel="noopener">Watch on external page ↗</a>` : ""}
      </div>`;
    $(".thumb", li).addEventListener("click", () => openPlayer(w));
    li.addEventListener("pointermove", e => { const r = li.getBoundingClientRect(); li.style.setProperty("--mx", e.clientX - r.left + "px"); li.style.setProperty("--my", e.clientY - r.top + "px"); });
    return li;
  };

  /* ---- render content ---- */
  const P = D.person;
  $("#reel-poster").src = D.showreel.poster;
  if (!D.showreel.placeholder) $("#reel-tag").remove();
  D.works.forEach((w, i) => $("#works-grid").append(Card(w, i)));
  D.expertise.forEach((x, i) => $("#exp-list").append(el("li", "reveal", `<span class="n">${String(i + 1).padStart(2, "0")}</span><h3>${esc(x.title)}</h3><p>${esc(x.text)}</p>`)));
  $("#about-text").innerHTML = D.about.paragraphs.map(p => `<p>${esc(p)}</p>`).join("");
  $("#about-facts").innerHTML = D.about.facts.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("");
  const mail = `mailto:${P.email}?subject=${encodeURIComponent("Project inquiry")}`;
  $("#mail-cta").href = mail; $("#mail-text").href = mail; $("#mail-text").textContent = P.email;
  P.socials.forEach(s => $("#socials").append(el("li", "", `<a href="${esc(s.href)}" target="_blank" rel="noopener">${esc(s.label)}${s.placeholder ? " <small>placeholder</small>" : ""}</a>`)));
  $("#year").textContent = new Date().getFullYear();

  /* ---- player: self-hosted video loads only on demand ---- */
  const dlg = $("#player"), body = $("#player-body");
  const fx = n => { if (calm) return; const e = $(".fx-" + n); e.classList.remove("go"); void e.offsetWidth; e.classList.add("go"); };
  function openPlayer(w) {
    body.innerHTML = "";
    const src = w.video || w.src, emb = w.embed;
    if (src) { const v = el("video"); v.src = src; v.controls = true; v.autoplay = true; v.playsInline = true; v.preload = "none"; body.append(v); }
    else if (emb) { const f = el("iframe"); f.src = emb; f.allow = "autoplay; fullscreen; picture-in-picture"; f.title = w.title; body.append(f); }
    else body.innerHTML = `<div><strong>Video coming soon</strong><p>Placeholder — add a <code>video</code> file, an <code>embed</code> URL or a <code>link</code> in <code>js/data.js</code>.</p></div>`;
    fx("flash"); dlg.showModal();
  }
  const closePlayer = () => { dlg.close(); body.innerHTML = ""; };
  $("#player-close").addEventListener("click", closePlayer);
  dlg.addEventListener("click", e => { if (e.target === dlg) closePlayer(); });
  dlg.addEventListener("close", () => (body.innerHTML = ""));
  $("#reel-play").addEventListener("click", () => openPlayer({ title: "Showreel", video: D.showreel.src, embed: D.showreel.embed }));

  /* ---- scroll reveals (BlurIn / WipeReveal) ---- */
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .15, rootMargin: "0px 0px -6% 0px" });
  document.querySelectorAll(".reveal,.wipe,.display,.display-xl").forEach(n => io.observe(n));
  // Hero headline plays on load, not on scroll
  requestAnimationFrame(() => document.querySelectorAll(".hero .reveal,.hero .display").forEach(n => n.classList.add("in")));

  /* ---- nav state + progress, LightLeak on section jumps ---- */
  const nav = $("#nav"), bar = $(".progress i");
  const onScroll = () => {
    nav.classList.toggle("solid", scrollY > 40);
    const h = document.documentElement; bar.style.transform = `scaleX(${scrollY / Math.max(1, h.scrollHeight - innerHeight)})`;
  };
  addEventListener("scroll", onScroll, { passive: true }); onScroll();
  document.querySelectorAll('a[href^="#"]').forEach(a => a.addEventListener("click", () => { if (a.getAttribute("href").length > 1) fx("leak"); }));

  /* ---- magnetic buttons (subtle) ---- */
  if (!calm && matchMedia("(hover:hover)").matches) document.querySelectorAll(".btn-lg,.hero-cta .btn").forEach(b => {
    b.addEventListener("pointermove", e => { const r = b.getBoundingClientRect(); b.style.translate = `${(e.clientX - r.left - r.width / 2) * .15}px ${(e.clientY - r.top - r.height / 2) * .25}px`; });
    b.addEventListener("pointerleave", () => (b.style.translate = ""));
  });
})();
