(() => {
  const D = window.PORTFOLIO, T = window.PORTFOLIO_PT, $ = (s, r = document) => r.querySelector(s);
  const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z"/></svg>';

  /* ---- language (EN default, PT on click) ---- */
  let lang = "en";
  try { if (localStorage.getItem("lang") === "pt") lang = "pt"; } catch (e) {}
  const EN_UI = {}; // captured from the HTML so English stays the single source
  document.querySelectorAll("[data-i18n]").forEach(n => (EN_UI[n.dataset.i18n] = n.innerHTML));
  document.querySelectorAll("[data-i18n-aria]").forEach(n => (EN_UI[n.dataset.i18nAria] = n.getAttribute("aria-label")));
  Object.assign(EN_UI, { ph: "Placeholder", ph_small: "placeholder", ext: "Watch on external page ↗", play: "Play", svc: "Services provided", soon: "Video coming soon", soon_txt: "Placeholder — add a <code>video</code> file, an <code>embed</code> URL or a <code>link</code> in <code>js/data.js</code>." });
  const ui = k => (lang === "pt" ? T.ui[k] : EN_UI[k]) ?? EN_UI[k];
  const pick = (kind, i, field) => (lang === "pt" && T[kind][i] && T[kind][i][field]) || D[kind][i][field];

  /* ---- reusable components ---- */
  const Card = (w, i) => {
    const title = pick("works", i, "title"), desc = pick("works", i, "description"), svcs = pick("works", i, "services");
    const n = String(i + 1).padStart(2, "0");
    const li = el("li", "card reveal");
    li.dataset.fx = "blur"; li.classList.add("in"); li.style.transitionDelay = (i % 3) * 0.1 + "s";
    li.innerHTML = `
      <button class="thumb" type="button" aria-label="${esc(ui("play"))} ${esc(title)}">
        ${w.thumb ? `<img src="${esc(w.thumb)}" alt="${esc(title)}" width="1280" height="720" loading="lazy" decoding="async" style="object-position:${esc(w.thumbPos || "50% 50%")}">`
                  : `<div class="ph" aria-hidden="true"><b>${n}</b></div>`}
        ${w.placeholder ? `<span class="tag">${esc(ui("ph"))}</span>` : ""}
        <span class="mini-play">${PLAY}</span>
      </button>
      <div class="card-body">
        <h3>${esc(title)}</h3>
        <p>${esc(desc)}</p>
        <ul class="svc" aria-label="${esc(ui("svc"))}">${svcs.map(s => `<li>${esc(s)}</li>`).join("")}</ul>
        ${w.link ? `<a class="ext" href="${esc(w.link)}" target="_blank" rel="noopener">${esc(ui("ext"))}</a>` : ""}
      </div>`;
    $(".thumb", li).addEventListener("click", () => openPlayer({ ...w, title }));
    li.addEventListener("pointermove", e => { const r = li.getBoundingClientRect(); li.style.setProperty("--mx", e.clientX - r.left + "px"); li.style.setProperty("--my", e.clientY - r.top + "px"); });
    return li;
  };

  /* ---- render content ---- */
  const P = D.person;
  $("#reel-poster").src = D.showreel.poster;
  $("#hero-bg-img").src = D.hero.image;
  if (D.hero.video) { const v = el("video"); v.src = D.hero.video; v.muted = true; v.loop = true; v.autoplay = true; v.playsInline = true; v.preload = "metadata"; v.poster = D.hero.image;
    v.addEventListener("loadedmetadata", () => (v.playbackRate = 1)); $("#hero-bg").append(v); $("#hero-bg-img").remove(); }
  if (!D.hero.placeholder) $("#hero-bg-tag").remove();
  const mail = `mailto:${P.email}?subject=${encodeURIComponent("Project inquiry")}`;
  $("#mail-cta").href = mail; $("#mail-text").href = mail; $("#mail-text").textContent = P.email;
  if (P.phone) { $("#tel-text").href = "tel:" + P.phone.replace(/[^+\d]/g, ""); $("#tel-text").textContent = P.phone; } else $("#tel-text").remove();
  $("#year").textContent = new Date().getFullYear();
  if (!D.showreel.placeholder) $("#reel-tag").remove();

  /* ---- expertise carousel: perspective slider, arrows / dots / drag / keys (same idea as the Ruaria "O que fazemos") ---- */
  let cur = 0;
  const vp = $("#cs-vp"), dots = $("#cs-dots");
  const place = () => {
    vp.querySelectorAll(".cs-slide").forEach((el2, i) => {
      const n = D.expertise.length; let d = (((i - cur) % n) + n) % n; if (d > n / 2) d -= n; // shortest way round: it loops
      const a = Math.abs(d), prev = Number(el2.dataset.d ?? d);
      if (Math.abs(d - prev) > 3) { el2.style.transition = "none"; } // wrapping slide jumps unseen (it is off the edge)
      el2.dataset.d = d;
      el2.style.setProperty("--d", d); el2.style.setProperty("--a", Math.min(3, a));
      el2.style.setProperty("--o", a >= 3 ? 0 : a === 2 ? 0.14 : 1 - a * 0.5);
      if (el2.style.transition === "none") { void el2.offsetWidth; el2.style.transition = ""; }
      el2.classList.toggle("is-active", d === 0); el2.setAttribute("aria-hidden", String(d !== 0));
    });
    dots.querySelectorAll("button").forEach((b, i) => b.classList.toggle("is-on", i === cur));
  };
  const go = (i) => { const n = D.expertise.length; cur = ((i % n) + n) % n; place(); };
  function renderCarousel() {
    vp.innerHTML = D.expertise.map((x, i) => {
      const im = D.expertiseImages[i] || { src: "", pos: "50% 50%" };
      return `<article class="cs-slide" data-i="${i}" role="group" aria-roledescription="slide" aria-label="${i + 1} / ${D.expertise.length}"><div class="cs-img" style="background-image:url(${esc(im.src)});background-position:${esc(im.pos)}"></div><div class="cs-shade"></div><span class="cs-n">${String(i + 1).padStart(2, "0")}</span><div class="cs-body"><h3>${esc(pick("expertise", i, "title"))}</h3><p>${esc(pick("expertise", i, "text"))}</p></div></article>`;
    }).join("");
    dots.innerHTML = D.expertise.map((_, i) => `<button type="button" class="cs-dot" aria-label="${i + 1}"></button>`).join("");
    dots.querySelectorAll("button").forEach((b, i) => b.addEventListener("click", () => go(i)));
    place();
  }
  $("#cs-prev").addEventListener("click", () => go(cur - 1));
  $("#cs-next").addEventListener("click", () => go(cur + 1));
  vp.addEventListener("keydown", e => { if (e.key === "ArrowLeft") { e.preventDefault(); go(cur - 1); } if (e.key === "ArrowRight") { e.preventDefault(); go(cur + 1); } });
  let x0 = null, moved = false;
  vp.addEventListener("pointerdown", e => { x0 = e.clientX; moved = false; });
  vp.addEventListener("pointermove", e => { if (x0 !== null && Math.abs(e.clientX - x0) > 8) moved = true; });
  addEventListener("pointerup", e => { if (x0 === null) return; const dx = e.clientX - x0; x0 = null; if (Math.abs(dx) > 40) go(cur + (dx < 0 ? 1 : -1)); });
  vp.addEventListener("click", e => { if (moved) return; const sl = e.target.closest(".cs-slide"); if (sl) go(Number(sl.dataset.i)); });

  function render() {
    document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";
    document.querySelectorAll("[data-i18n]").forEach(n => { if (n.id === "reel-tag" && !n.isConnected) return; n.innerHTML = ui(n.dataset.i18n); });
    document.querySelectorAll("[data-i18n-aria]").forEach(n => n.setAttribute("aria-label", ui(n.dataset.i18nAria)));
    document.querySelectorAll(".lang button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
    const items = lang === "pt" ? T.strip : D.strip, once = items.map(t => `<span>${esc(t)}</span>`).join("");
    $("#strip-track").innerHTML = once + once + once + once; // 4 copies; the loop moves by exactly one half
    $("#works-grid").replaceChildren(...D.works.map((w, i) => Card(w, i)));
    renderCarousel();
    const ab = lang === "pt" ? T.about : D.about;
    $("#about-text").innerHTML = ab.paragraphs.map(p => `<p>${esc(p)}</p>`).join("");
    $("#about-facts").innerHTML = ab.facts.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("");
    $("#socials").replaceChildren(...P.socials.map(s => el("li", "", `<a href="${esc(s.href)}" target="_blank" rel="noopener">${esc(s.label)}${s.placeholder ? ` <small>${esc(ui("ph_small"))}</small>` : ""}</a>`)));
  }
  render();
  document.querySelectorAll(".lang button").forEach(b => b.addEventListener("click", () => {
    if (b.dataset.lang === lang) return;
    lang = b.dataset.lang; try { localStorage.setItem("lang", lang); } catch (e) {}
    render();
  }));

  /* ---- player: self-hosted video loads only on demand ---- */
  const dlg = $("#player"), body = $("#player-body");
  const fx = n => { if (calm) return; const e = $(".fx-" + n); e.classList.remove("go"); void e.offsetWidth; e.classList.add("go"); };
  function openPlayer(w) {
    body.innerHTML = "";
    const src = w.video || w.src, emb = w.embed;
    if (src) { const v = el("video"); v.src = src; v.controls = true; v.autoplay = true; v.playsInline = true; v.preload = "none"; body.append(v); }
    else if (emb) { const f = el("iframe"); f.src = emb; f.allow = "autoplay; fullscreen; picture-in-picture"; f.title = w.title; body.append(f); }
    else body.innerHTML = `<div><strong>${ui("soon")}</strong><p>${ui("soon_txt")}</p></div>`;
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

  /* ---- CFDesigner scroll sequence: 73 frames on a canvas, driven by scroll (smoothed) ---- */
  (() => {
    const sec = $("#seq"), cv = $("#seq-canvas"), hint = $(".seq-hint"), g = cv.getContext("2d"), N = 73;
    const frames = new Array(N); let loaded = false, shown = -1, target = 0, cur2 = 0;
    const load = () => { if (loaded) return; loaded = true; for (let i = 0; i < N; i++) { const im = new Image(); im.decoding = "async"; im.src = `assets/seq/f${String(i + 1).padStart(3, "0")}.webp`; im.onload = () => { if (i === 0 || i === Math.round(cur2)) draw(true); }; frames[i] = im; } };
    const draw = (force) => { let i = Math.round(cur2); while (i > 0 && !(frames[i] && frames[i].complete && frames[i].naturalWidth)) i--; if (i === shown && !force) return; const im = frames[i]; if (!im || !im.naturalWidth) return; shown = i; g.drawImage(im, 0, 0, cv.width, cv.height); };
    const progress = () => { const r = sec.getBoundingClientRect(), span = r.height - innerHeight; return Math.max(0, Math.min(1, -r.top / Math.max(1, span))); };
    new IntersectionObserver(([e]) => { if (e.isIntersecting) load(); }, { rootMargin: "100% 0px" }).observe(sec);
    if (calm) { load(); cur2 = N - 1; setTimeout(() => draw(true), 300); return; }
    const tick = () => { target = Math.min(1, progress() / 0.85) * (N - 1); cur2 += (target - cur2) * 0.18; if (Math.abs(target - cur2) < 0.01) cur2 = target; draw(); hint.style.opacity = progress() > 0.04 ? 0 : 1; requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  })();
})();
