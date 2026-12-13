/* Smooth scroll, cursor ring and velocity skew. The page works without this file. */
(() => {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const $ = (s, scope = document) => scope.querySelector(s);
  const root = document.documentElement;
  const dialog = $("#engage");

  /* 1. Smooth scroll (Lenis, loaded just before this file) */
  let lenis = null;
  if (window.Lenis) {
    lenis = new window.Lenis({ lerp: 0.1, smoothWheel: true });
    window.__lenis = lenis;

    // in-page links glide to their section
    document.addEventListener("click", (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link || link.dataset.open || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const id = link.getAttribute("href");
      const target = id.length > 1 && document.getElementById(id.slice(1));
      if (!target) return;
      e.preventDefault();
      const offset = id === "#top" || id === "#main" ? 0 : -parseFloat(getComputedStyle(target).scrollMarginTop || 0);
      lenis.scrollTo(target, { offset });
      history.pushState(null, "", id);
      if (link.classList.contains("skip")) {
        target.setAttribute("tabindex", "-1");
        target.focus({ preventScroll: true });
      }
    });

    // the page holds still while a form is open
    if (dialog) {
      dialog.setAttribute("data-lenis-prevent", "");
      const sync = () => (dialog.open ? lenis.stop() : lenis.start());
      new MutationObserver(sync).observe(dialog, { attributes: true, attributeFilter: ["open"] });
      sync();
    }
  }

  /* 2. Velocity: the tilted band leans as the page speeds up */
  const band = $(".band");
  let lastY = window.scrollY;
  let skew = 0;

  /* 3. Cursor ring with a label (mouse users only) */
  const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  let ring = null;
  let label = null;
  const pointer = { x: -100, y: -100 };
  const eased = { x: -100, y: -100 };
  if (fine) {
    ring = document.createElement("div");
    ring.className = "cursor";
    ring.setAttribute("aria-hidden", "true");
    label = document.createElement("span");
    ring.append(label);
    document.body.append(ring);

    const id = document.documentElement.lang === "id";
    const cards = [
      [".poster", id ? "Putar" : "Play"],
      [".feature figure a, .ventures li a, .shelf li a, .essays a, .press a", id ? "Lihat" : "View"],
    ];
    const update = (node) => {
      if (!node || !node.closest) return;
      const hidden = node.closest("input, select, textarea, iframe, dialog");
      const card = cards.find(([selector]) => node.closest(selector));
      ring.classList.toggle("is-hidden", Boolean(hidden));
      ring.classList.toggle("is-card", Boolean(card) && !hidden);
      ring.classList.toggle("is-link", !card && !hidden && Boolean(node.closest("a, button, summary")));
      label.textContent = card ? card[1] : "";
    };
    window.addEventListener("pointermove", (e) => {
      if (e.pointerType !== "mouse") return;
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      if (!ring.classList.contains("is-ready")) {
        eased.x = pointer.x;
        eased.y = pointer.y;
        ring.classList.add("is-ready");
      }
      update(e.target);
    }, { passive: true });
    window.addEventListener("scroll", () => update(document.elementFromPoint(pointer.x, pointer.y)), { passive: true });
    root.addEventListener("pointerleave", () => ring.classList.remove("is-ready"));
    // a clicked video becomes an iframe, which the ring cannot follow into
    window.addEventListener("blur", () => ring.classList.remove("is-ready"));
  }

  const frame = (time) => {
    if (lenis) lenis.raf(time);

    const y = window.scrollY;
    const target = Math.max(-9, Math.min(9, (lastY - y) * 0.18));
    lastY = y;
    skew += (target - skew) * 0.09;
    if (Math.abs(skew) < 0.01) skew = 0;
    if (band) band.style.setProperty("--skew", `${skew.toFixed(2)}deg`);

    if (ring) {
      eased.x += (pointer.x - eased.x) * 0.2;
      eased.y += (pointer.y - eased.y) * 0.2;
      ring.style.translate = `${eased.x}px ${eased.y}px`;
      if (dialog && dialog.open) ring.classList.remove("is-ready");
    }
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
})();
