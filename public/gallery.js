/* Gallery page: each photo opens whole in a viewer, with its caption. Arrows, swipe and Esc work;
   without this script the photos are plain links to the large files. */
(() => {
  const viewer = document.getElementById("viewer");
  // Sunil asked that the photos not be saved with a right click or a long press. This only stops casual saving:
  // the menu and dragging are blocked on the photos, nothing else on the page changes.
  const guarded = (t) => t instanceof Element && t.closest("[data-shot], .g-viewer-frame img");
  ["contextmenu", "dragstart"].forEach((type) => document.addEventListener(type, (e) => { if (guarded(e.target)) e.preventDefault(); }));
  const shots = [...document.querySelectorAll("[data-shot]")];
  if (!viewer || typeof viewer.showModal !== "function" || !shots.length) return;
  const img = viewer.querySelector("img");
  const [title, detail, count] = ["b", "span", "small"].map((tag) => viewer.querySelector(`figcaption ${tag}`));
  let at = 0;
  let opener = null;

  const preload = (i) => { const a = shots[(i + shots.length) % shots.length]; const p = new Image(); p.src = a.getAttribute("href"); };
  const show = (i) => {
    at = (i + shots.length) % shots.length;
    const a = shots[at];
    img.src = a.getAttribute("href");
    img.width = Number(a.dataset.w);
    img.height = Number(a.dataset.h);
    img.alt = a.querySelector("img").alt;
    title.textContent = a.dataset.title;
    detail.textContent = a.dataset.detail || "";
    detail.hidden = !a.dataset.detail;
    count.textContent = `${at + 1} ${viewer.dataset.of} ${shots.length}`;
    preload(at + 1);
    preload(at - 1);
  };
  const open = (i) => {
    opener = shots[i];
    show(i);
    document.documentElement.style.overflow = "hidden";
    viewer.showModal();
  };

  shots.forEach((a, i) => a.addEventListener("click", (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button > 0) return;
    e.preventDefault();
    open(i);
  }));
  viewer.querySelector(".g-viewer-prev").addEventListener("click", () => show(at - 1));
  viewer.querySelector(".g-viewer-next").addEventListener("click", () => show(at + 1));
  viewer.querySelector(".g-viewer-close").addEventListener("click", () => viewer.close());
  viewer.addEventListener("close", () => {
    document.documentElement.style.overflow = "";
    (shots[at] || opener)?.focus({ preventScroll: true });
  });
  // a click on the dark space around the photo closes the viewer
  viewer.addEventListener("click", (e) => { if (e.target === viewer || e.target.classList.contains("g-viewer-frame")) viewer.close(); });
  viewer.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") { e.preventDefault(); show(at - 1); }
    if (e.key === "ArrowRight") { e.preventDefault(); show(at + 1); }
  });
  // swipe left or right on a phone
  let startX = null;
  let swiped = false;
  viewer.addEventListener("pointerdown", (e) => { startX = e.clientX; swiped = false; });
  viewer.addEventListener("pointerup", (e) => {
    if (startX === null) return;
    const dx = e.clientX - startX;
    startX = null;
    if (Math.abs(dx) > 50) { swiped = true; show(at + (dx < 0 ? 1 : -1)); }
  });
  // the click that ends a swipe does not close the viewer
  viewer.addEventListener("click", (e) => { if (swiped) { e.stopImmediatePropagation(); swiped = false; } }, true);
})();
