/* Motion Library · primitivas. JS puro, sem dependências.
   Uso por atributos: data-reveal, data-split, data-parallax, .mo-marquee, .mo-expand, .mo-header */
(function () {
  var d = document, root = d.documentElement;
  var C = Object.assign({ threshold: .2, once: true, rootMargin: "0px 0px -5% 0px", staggerGroup: .08, headerScroll: 24, parallax: true }, window.MOTION_CONFIG || {});
  var F = Object.assign({ reveal: 1, split: 1, marquee: 1, expand: 1, header: 1, parallax: 1 }, C.features || {});
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  root.classList.add("mo-js");

  function $$(s, el) { return Array.prototype.slice.call((el || d).querySelectorAll(s)); }

  /* ---- split de texto em palavras/letras (mantém o texto acessível) ---- */
  function split(el) {
    if (el.__moSplit) return; el.__moSplit = 1;
    var mode = el.getAttribute("data-split") || "letter", i = 0;
    el.setAttribute("aria-label", el.textContent.replace(/\s+/g, " ").trim());
    function walk(parent) {
      Array.prototype.slice.call(parent.childNodes).forEach(function (n) {
        if (n.nodeType === 1) { if (n.nodeName !== "BR") walk(n); return; }  /* <em>, <span>: entra; <br>: preserva */
        if (n.nodeType !== 3) return;
        var frag = d.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(function (tok) {
          if (!tok) return;
          if (/^\s+$/.test(tok)) { frag.appendChild(d.createTextNode(" ")); return; }
          var w = d.createElement("span"); w.className = "mo-w"; w.setAttribute("aria-hidden", "true");
          if (mode === "word") { var s = d.createElement("span"); s.className = "mo-wd"; s.style.setProperty("--i", i++); s.textContent = tok; w.appendChild(s); }
          else tok.split("").forEach(function (ch) { var s = d.createElement("span"); s.className = "mo-c"; s.style.setProperty("--i", i++); s.textContent = ch; w.appendChild(s); });
          frag.appendChild(w);
        });
        parent.replaceChild(frag, n);
      });
    }
    walk(el);
  }

  /* ---- reveal + split via IntersectionObserver ---- */
  function observeReveals() {
    var els = $$("[data-reveal]").filter(function () { return F.reveal; }).concat($$("[data-split]").filter(function () { return F.split; }));
    els.forEach(function (el) {
      var t = el.getAttribute("data-delay"); if (t) el.style.setProperty("--delay", t + "s");
      var du = el.getAttribute("data-duration"); if (du) el.style.setProperty("--d", du + "s");
      if (el.hasAttribute("data-split")) split(el);
    });
    if (reduce || !("IntersectionObserver" in window)) { els.forEach(function (e) { e.classList.add("is-in"); }); return; }
    var last = 0, run = 0;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        var el = en.target;
        if (en.isIntersecting) {
          var now = performance.now(); run = (now - last < 150) ? run + 1 : 0; last = now;
          if (!el.hasAttribute("data-delay") && el.hasAttribute("data-group")) el.style.setProperty("--delay", (run * C.staggerGroup) + "s");
          el.classList.add("is-in"); if (C.once) io.unobserve(el);
        } else if (!C.once) el.classList.remove("is-in");
      });
    }, { threshold: C.threshold, rootMargin: C.rootMargin });
    els.forEach(function (e) { io.observe(e); });
  }

  /* ---- marquee: duplica o conteúdo para o laço contínuo ---- */
  function marquees() {
    $$(".mo-marquee").forEach(function (m) {
      if (m.__mo) return; m.__mo = 1;
      var track = m.querySelector(".mo-track"); if (!track) return;
      var sp = m.getAttribute("data-speed"); if (sp) m.style.setProperty("--mo-marquee-speed", sp + "s");
      var g = m.getAttribute("data-gap"); if (g) m.style.setProperty("--mo-gap", g + "px");
      var kids = Array.prototype.slice.call(track.children);
      // garante largura mínima de 2x a faixa; depois duplica o conjunto (metade = laço)
      var need = Math.ceil((m.clientWidth * 2) / Math.max(track.scrollWidth, 1));
      var base = kids.slice();
      for (var r = 1; r < Math.max(need, 1); r++) base.forEach(function (k) { track.appendChild(clone(k)); });
      Array.prototype.slice.call(track.children).forEach(function (k) { track.appendChild(clone(k)); });
    });
    function clone(k) { var c = k.cloneNode(true); c.setAttribute("aria-hidden", "true"); return c; }
  }

  /* ---- cards expansíveis: troca de imagem por bolinha ---- */
  function expand() {
    $$(".mo-expand").forEach(function (list) {
      var f = list.getAttribute("data-expand"); if (f) list.style.setProperty("--mo-expand", f);
      $$(".mo-card", list).forEach(function (card) {
        var imgs = $$(".mo-img", card), sw = $$(".mo-sw button", card);
        sw.forEach(function (b, i) {
          b.setAttribute("aria-label", "Mostrar variação " + (i + 1));
          b.addEventListener("click", function () {
            imgs.forEach(function (im, j) { im.classList.toggle("is-on", j === i); });
            sw.forEach(function (x, j) { x.classList.toggle("is-on", j === i); });
          });
        });
      });
    });
  }

  /* ---- cabeçalho e parallax (um único listener de scroll, rAF) ---- */
  function scrollBits() {
    var hdr = F.header && $$(".mo-header"), par = (F.parallax && C.parallax && !reduce) ? $$("[data-parallax]") : [], tick = false;
    function frame() {
      tick = false; var y = window.pageYOffset;
      (hdr || []).forEach(function (h) { h.classList.toggle("is-scrolled", y > C.headerScroll); });
      par.forEach(function (el) {
        var r = el.parentElement.getBoundingClientRect(), vh = window.innerHeight;
        if (r.bottom < -100 || r.top > vh + 100) return;
        var k = parseFloat(el.getAttribute("data-parallax")) || .15, mid = (r.top + r.height / 2 - vh / 2);
        el.style.transform = "translate3d(0," + (-mid * k).toFixed(1) + "px,0)";
      });
    }
    function on() { if (!tick) { tick = true; requestAnimationFrame(frame); } }
    window.addEventListener("scroll", on, { passive: true }); window.addEventListener("resize", on); frame();
  }

  function init() { observeReveals(); if (F.marquee) marquees(); if (F.expand) expand(); scrollBits(); }
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", init); else init();
  window.Motion = { split: split, refresh: init };
})();
