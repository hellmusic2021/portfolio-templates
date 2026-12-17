/* photo-loop gallery — one job: drive the horizontal infinite strip.
   Techniques (docs/infinite-loop-index-gallery.md):
   horizontal infinite scroll (per-card modulo positioning),
   drag + wheel + inertia, viewfinder local distortion (pointer lens +
   film-band edge curl), index/expanded dual mode,
   randomized start (randomized encounter). */
(() => {
  "use strict";
  const strip = document.querySelector(".strip");
  const cards = Array.from(strip.children);
  const root = getComputedStyle(document.documentElement);
  const num = (name) => parseFloat(root.getPropertyValue(name));
  const step = () => num("--card-w") + num("--card-gap");
  const mod = (n, m) => ((n % m) + m) % m;
  const clamp = (n, lo, hi) => Math.min(hi, Math.max(lo, n));

  let x = Math.random() * cards.length * step(); // randomized encounter
  let vel = 0;
  let drag = null;
  let moved = 0;
  let downCard = null;

  /* Viewfinder lens: the pointer is the viewfinder. Distortion concentrates
     around it and fades out elsewhere — photoyoshi deforms locally (hover
     near the cursor), not with one global skew over every card. lensOn eases
     0..1 so the lens fades in/out instead of snapping. */
  let lensX = 0, lensGoal = 0, lensOn = 0;
  strip.addEventListener("pointermove", (e) => { lensX = e.clientX; lensGoal = 1; });
  strip.addEventListener("pointerleave", () => { lensGoal = 0; });
  strip.addEventListener("pointercancel", () => { lensGoal = 0; });

  /* Place every card by modulo so the strip loops seamlessly. Per-card,
     local deformation only:
     - lens: velocity skew + magnification scale with proximity to the
       pointer (quadratic falloff inside --distort-radius);
     - film-band curl: cards near the viewport edges bend away (translateY
       arc + rotateY + shrink), the photoyoshi band look from the screenshot;
       the middle stays flat. */
  function render() {
    const cw = num("--card-w");
    const st = cw + num("--card-gap");
    const w = cards.length * st;
    const radius = num("--distort-radius") || 300;
    const mid = innerWidth / 2;
    const skew = clamp(vel * 0.12, -4, 4); // velocity distortion, localised by the lens
    lensOn += (lensGoal - lensOn) * 0.18; // ease the lens in/out
    cards.forEach((card, i) => {
      const offset = mod(i * st - x, w) - st;
      const cx = offset + cw / 2; // card centre in viewport x
      let t = 0; // lens weight: 1 at the pointer, 0 beyond the radius
      if (lensOn > 0.01) {
        t = lensOn * clamp(1 - Math.abs(cx - lensX) / radius, 0, 1);
        t *= t; // quadratic falloff keeps the deformation near the viewfinder
      }
      const edge = clamp((Math.abs(cx - mid) / mid - 0.62) / 0.38, 0, 1);
      const curl = edge * edge * (3 - 2 * edge); // smoothstep: flat middle, curled edges
      const arcY = 44 * curl;
      const tilt = (cx < mid ? 24 : -24) * curl;
      const shrink = 1 - 0.12 * curl;
      const mag = 1 + 0.06 * t; // the viewfinder magnifies what it centres on
      card.style.transform =
        "translateX(" + offset + "px) translateY(" + arcY + "px) scale(" +
        (mag * shrink) + ") skewX(" + (skew * t) + "deg) rotateY(" + tilt + "deg)";
    });
    vel *= 0.92; // inertia decay
    requestAnimationFrame(render);
  }

  strip.addEventListener("pointerdown", (e) => {
    drag = e.clientX;
    moved = 0;
    vel = 0;
    downCard = e.target.closest(".card");
    strip.setPointerCapture(e.pointerId);
  });
  strip.addEventListener("pointermove", (e) => {
    if (drag === null) return;
    const dx = e.clientX - drag;
    drag = e.clientX;
    moved += Math.abs(dx);
    x -= dx;
    vel = clamp(-dx, -48, 48); // flick cap: one huge move must not launch inertia
  });
  const endDrag = () => { drag = null; }; // release: inertia keeps vel (glide)
  /* pointercancel: the browser took the gesture (vertical page scroll,
     system gesture) — the horizontal flick is over, so kill vel too. */
  strip.addEventListener("pointerup", endDrag);
  strip.addEventListener("pointercancel", () => { drag = null; vel = 0; });
  strip.addEventListener("wheel", (e) => {
    e.preventDefault();
    x += e.deltaX || e.deltaY;
  }, { passive: false });

  /* Expanded view: index/expanded dual mode. */
  const view = document.querySelector(".view");
  const vPhoto = view.querySelector(".view-photo");
  const vCap = view.querySelector(".view-cap");
  const zLayer = vPhoto.querySelector(".view-zoom");
  const zImg = zLayer.querySelector("img");
  let current = 0;

  /* Expanded-view zoom: wheel or click zooms around the pointer, drag pans
     once zoomed, click again resets. Prev／next／Esc keep working as before
     (they only call show/open/close, which reset the zoom). */
  let zScale = 1, zX = 0, zY = 0, zMoved = 0, zDrag = null;
  const zoomMax = () => num("--zoom-max") || 4;
  function applyZoom() {
    zLayer.style.transform =
      "translate(" + zX + "px, " + zY + "px) scale(" + zScale + ")";
    vPhoto.classList.toggle("zoomed", zScale > 1.01);
  }
  function clampPan() {
    zX = clamp(zX, -(zScale - 1) * vPhoto.clientWidth, 0);
    zY = clamp(zY, -(zScale - 1) * vPhoto.clientHeight, 0);
  }
  function resetZoom() { zScale = 1; zX = 0; zY = 0; applyZoom(); }
  /* Zoom around a point local to the frame: keep the content point that
     was under it pinned there (transform-origin 0 0 math). */
  function zoomAt(mx, my, next) {
    const k = next / zScale;
    zX = mx - (mx - zX) * k;
    zY = my - (my - zY) * k;
    zScale = next;
    clampPan();
    applyZoom();
  }
  vPhoto.addEventListener("wheel", (e) => {
    e.preventDefault();
    const r = vPhoto.getBoundingClientRect();
    zoomAt(e.clientX - r.left, e.clientY - r.top,
      clamp(zScale * Math.exp(-e.deltaY * 0.002), 1, zoomMax()));
  }, { passive: false });
  vPhoto.addEventListener("pointerdown", (e) => {
    zDrag = { x: e.clientX, y: e.clientY, zx: zX, zy: zY, moved: 0 };
    zMoved = 0;
    vPhoto.setPointerCapture(e.pointerId);
  });
  vPhoto.addEventListener("pointermove", (e) => {
    if (!zDrag) return;
    const dx = e.clientX - zDrag.x, dy = e.clientY - zDrag.y;
    zDrag.moved += Math.abs(dx) + Math.abs(dy);
    zX = zDrag.zx + dx;
    zY = zDrag.zy + dy;
    clampPan();
    applyZoom();
  });
  const zEnd = () => { if (zDrag) zMoved = zDrag.moved; zDrag = null; };
  vPhoto.addEventListener("pointerup", zEnd);
  vPhoto.addEventListener("pointercancel", zEnd);
  vPhoto.addEventListener("click", (e) => {
    if (zMoved > 6) return; // a pan, not a tap
    const r = vPhoto.getBoundingClientRect();
    if (zScale > 1.01) resetZoom();
    else zoomAt(e.clientX - r.left, e.clientY - r.top, Math.min(2.5, zoomMax()));
  });

  function show(i) {
    current = mod(i, cards.length);
    const card = cards[current];
    zLayer.style.setProperty("--ph", card.style.getPropertyValue("--ph"));
    /* image swap hook: a card <img> is copied into the zoom layer, so the
       expanded view zooms the real photo, not just the color block */
    const img = card.querySelector(".photo img");
    if (img) {
      zImg.src = img.getAttribute("src");
      zImg.alt = img.getAttribute("alt") || "";
      zImg.hidden = false;
    } else {
      zImg.removeAttribute("src");
      zImg.hidden = true;
    }
    vCap.innerHTML = card.querySelector("figcaption").innerHTML;
    resetZoom();
  }
  function open(i) {
    show(i);
    view.hidden = false;
    document.body.classList.add("locked");
  }
  function close() {
    view.hidden = true;
    document.body.classList.remove("locked");
    resetZoom();
  }
  /* Deep link: index.html?open=N (1-based) opens that work in the expanded
     view on load — shareable photo links and listing screenshots. */
  const wanted = new URLSearchParams(location.search).get("open");
  if (wanted) open(clamp(Number(wanted) || 1, 1, cards.length) - 1);
  cards.forEach((card, i) => {
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(i); }
    });
  });
  /* Pointer capture retargets click to the strip, so open by
     delegation from the card recorded at pointerdown. */
  strip.addEventListener("click", () => {
    if (moved <= 6 && downCard) open(cards.indexOf(downCard));
  });
  view.addEventListener("click", (e) => {
    const jump = e.target.dataset ? e.target.dataset.step : undefined;
    if (jump) show(current + Number(jump));
    else if (e.target === view || e.target.closest(".view-close")) close();
  });
  addEventListener("keydown", (e) => {
    if (view.hidden) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowRight") show(current + 1);
    if (e.key === "ArrowLeft") show(current - 1);
  });

  render();
})();