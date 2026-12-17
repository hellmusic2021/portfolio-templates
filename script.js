/* photo-loop gallery — one job: drive the horizontal infinite strip.
   Techniques (docs/infinite-loop-index-gallery.md):
   horizontal infinite scroll (per-card modulo positioning),
   drag + wheel + inertia, velocity skew, index/expanded dual mode,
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

  /* Place every card by modulo so the strip loops seamlessly. */
  function render() {
    const w = cards.length * step();
    const skew = clamp(vel * 0.12, -4, 4); // velocity distortion
    cards.forEach((card, i) => {
      const offset = mod(i * step() - x, w) - step();
      card.style.transform = "translateX(" + offset + "px) skewX(" + skew + "deg)";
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
    vel = -dx;
  });
  const endDrag = () => { drag = null; };
  strip.addEventListener("pointerup", endDrag);
  strip.addEventListener("pointercancel", endDrag);
  strip.addEventListener("wheel", (e) => {
    e.preventDefault();
    x += e.deltaX || e.deltaY;
  }, { passive: false });

  /* Expanded view: index/expanded dual mode. */
  const view = document.querySelector(".view");
  const vPhoto = view.querySelector(".view-photo");
  const vCap = view.querySelector(".view-cap");
  let current = 0;
  function show(i) {
    current = mod(i, cards.length);
    const card = cards[current];
    vPhoto.style.setProperty("--ph", card.style.getPropertyValue("--ph"));
    vCap.innerHTML = card.querySelector("figcaption").innerHTML;
  }
  function open(i) {
    show(i);
    view.hidden = false;
    document.body.classList.add("locked");
  }
  function close() {
    view.hidden = true;
    document.body.classList.remove("locked");
  }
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