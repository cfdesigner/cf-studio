/* FundoCF for the web — port of design-systems/cfdesigner/fundos/FundoCF.tsx.
   Thin bronze (#8a6a2a) line graphics on the void, low opacity, slow movement.
   One variant per scene: hero = "visor", expertise = "grade", contact = "losangos".
   Usage: <canvas class="fundo" data-variante="visor" data-foco=".74,.45" data-intensidade=".7"> */
(() => {
  const BRONZE = [138, 106, 42], FPS = 30;
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const rgba = (a) => `rgba(${BRONZE[0]},${BRONZE[1]},${BRONZE[2]},${Math.max(0, Math.min(1, a))})`;

  const losango = (c, x, y, r) => { c.moveTo(x, y - r); c.lineTo(x + r, y); c.lineTo(x, y + r); c.lineTo(x - r, y); c.closePath(); };
  const cruz = (c, x, y, r) => { c.moveTo(x - r, y); c.lineTo(x + r, y); c.moveTo(x, y - r); c.lineTo(x, y + r); };
  const stroke = (c, a, w, fn) => { c.beginPath(); fn(c); c.strokeStyle = rgba(a); c.lineWidth = w; c.stroke(); };

  const V = {
    visor(c, f, W, H, u, cx, cy, p) {
      const w = 2.2 * u, tx = [W / 3, 2 * W / 3], ty = [H / 3, 2 * H / 3];
      const R = Math.min(W, H) * 0.34, girar = Math.sin(f / 70) * 2.5 * Math.PI / 180;
      stroke(c, .11 * p, w, k => { k.moveTo(0, 0); k.lineTo(W, H); k.moveTo(W, 0); k.lineTo(0, H); });
      stroke(c, .26 * p, w, k => tx.forEach(x => { k.moveTo(x, 0); k.lineTo(x, H); }));
      stroke(c, .26 * p, w, k => ty.forEach(y => { k.moveTo(0, y); k.lineTo(W, y); }));
      c.save(); c.translate(cx, cy); c.rotate(girar); c.translate(-cx, -cy);
      stroke(c, .3 * p, w, k => losango(k, cx, cy, R));
      stroke(c, .2 * p, w, k => losango(k, cx, cy, R * .66));
      c.restore();
      stroke(c, .6 * p, w, k => tx.forEach(x => ty.forEach(y => cruz(k, x, y, 11 * u))));
      stroke(c, .55 * p, w, k => cruz(k, cx, cy, 30 * u));
      stroke(c, .7 * p, w, k => k.arc(cx, cy, 9 * u * (1 + Math.sin(f / 22) * .04), 0, 7));
      const a = 52 * u, b = 76 * u, m = 28 * u; // enquadramento nos cantos
      stroke(c, .7 * p, w * 1.3, k => [[m, m, 1, 1], [W - m, m, -1, 1], [m, H - m, 1, -1], [W - m, H - m, -1, -1]].forEach(([x, y, sx, sy]) => { k.moveTo(x, y + sy * b); k.lineTo(x, y); k.lineTo(x + sx * a, y); }));
    },
    grade(c, f, W, H, u, cx, cy, p) {
      const cel = 96 * u, d = (f * .25 * u) % cel, w = 1.6 * u;
      stroke(c, .45 * p, w, k => { for (let x = d - cel; x < W + cel; x += cel) { k.moveTo(x, 0); k.lineTo(x, H); } for (let y = d - cel; y < H + cel; y += cel) { k.moveTo(0, y); k.lineTo(W, y); } });
      [[-3, -5], [4, -3], [-4, 1], [3, 3], [-1, 6], [5, 7], [-5, 8], [6, -1], [-6, -2]].forEach(([gx, gy], i) => {
        const pulso = (Math.sin(f / 16 - i * 1.25) + 1) / 2;
        stroke(c, p * (.18 + .7 * pulso), 2.2 * u, k => cruz(k, cx + gx * cel + d, cy + gy * cel + d, 15 * u));
      });
      stroke(c, .6 * p, 2.2 * u, k => { losango(k, W * .88, H * .1, 30 * u); losango(k, W * .13, H * .4, 17 * u); });
      stroke(c, .45 * p, 2.2 * u, k => { const s = 46 * u, y = H * .84 + Math.sin(f / 40) * 6 * u; k.rect(W * .1, y, s, s); });
    },
    losangos(c, f, W, H, u, cx, cy, p) {
      const cc = 150 * u, d = (f * .3 * u) % (cc * 2), n = Math.ceil((W + H) / cc) + 4, w = 2.2 * u;
      stroke(c, .3 * p, w, k => { for (let i = -n; i <= n; i++) { const x = i * cc + d; k.moveTo(x, 0); k.lineTo(x + H, H); k.moveTo(x, 0); k.lineTo(x - H, H); } });
      const R = Math.min(W, H) * .3 * (1 + Math.sin(f / 30) * .015);
      stroke(c, .55 * p, w * 1.2, k => losango(k, cx, cy, R));
      stroke(c, .35 * p, w, k => losango(k, cx, cy, R * .72));
      stroke(c, .2 * p, w, k => losango(k, cx, cy, R * 1.28));
      [[.18, .3, 0], [.8, .22, 2], [.7, .72, 4], [.25, .78, 6], [.5, .1, 3]].forEach(([x, y, fase]) => {
        c.beginPath(); losango(c, W * x, H * y, 13 * u); c.fillStyle = rgba(p * (.1 + .5 * ((Math.sin(f / 18 - fase) + 1) / 2))); c.fill();
      });
    },
  };

  document.querySelectorAll("canvas.fundo").forEach((cv) => {
    const draw = V[cv.dataset.variante]; if (!draw) return;
    const [fx, fy] = (cv.dataset.foco || ".5,.45").split(",").map(Number);
    const inten = Number(cv.dataset.intensidade || 1), c = cv.getContext("2d");
    let W = 0, H = 0, u = 1, visible = false, last = 0, t0 = performance.now();
    const size = () => {
      const r = cv.getBoundingClientRect(), dpr = Math.min(devicePixelRatio || 1, 2);
      W = r.width; H = r.height; u = Math.min(W, H) / 1080 * 1.35;
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); c.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const frame = (now) => {
      if (visible && !calm) requestAnimationFrame(frame);
      if (now - last < 1000 / FPS) return; last = now;
      const f = (now - t0) / 1000 * FPS, p = calm ? 1 : Math.min(1, f / 24) ** .5 * inten;
      c.clearRect(0, 0, W, H); draw(c, f, W, H, u, W * fx, H * fy, p * (calm ? inten : 1));
    };
    new ResizeObserver(() => { size(); if (calm) frame(performance.now() + 1000); }).observe(cv);
    new IntersectionObserver(([e]) => { const was = visible; visible = e.isIntersecting; if (visible && !was) { t0 = performance.now() - (calm ? 0 : 0); requestAnimationFrame(frame); } }).observe(cv);
  });
})();
