/* Motion for the How Can I Help page. The page is complete without this file. */
(() => {
  const root = document.documentElement;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  root.classList.add("motion");

  const $ = (s, scope = document) => scope.querySelector(s);
  const $$ = (s, scope = document) => [...scope.querySelectorAll(s)];
  const clamp = (n, min = 0, max = 1) => Math.min(max, Math.max(min, n));
  const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  /* 1. Headings rise word by word out of a mask (styles in motion.css) */
  const splitWords = (node, make) => {
    [...node.childNodes].forEach((child) => {
      if (child.nodeType !== Node.TEXT_NODE) return splitWords(child, make);
      child.replaceWith(...child.textContent.split(/(\s+)/).map((part) =>
        part.trim() ? make(part) : document.createTextNode(part)));
    });
  };
  const headings = $$(".refer-head h2, .lens-head h2, .area-head h2, .collab-head h2, .finale h2");
  headings.forEach((h) => {
    let n = 0;
    splitWords(h, (part) => {
      const mask = document.createElement("span");
      const inner = document.createElement("span");
      mask.className = "mask";
      inner.textContent = part;
      inner.style.transitionDelay = `${n++ * 70}ms`;
      mask.append(inner);
      return mask;
    });
    h.classList.add("split");
  });
  const io = new IntersectionObserver((entries) => entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    io.unobserve(entry.target);
    entry.target.classList.add("risen");
  }), { threshold: 0.3 });
  headings.forEach((h) => io.observe(h));

  /* 2. Scroll: reading progress and a slow drift on the hero circles */
  const bar = $(".progress");
  const art = $(".hh-art");
  const hero = $(".hh");
  let frame = 0;
  const draw = () => {
    frame = 0;
    const y = window.scrollY;
    const vh = window.innerHeight;
    if (bar) bar.style.transform = `scaleX(${clamp(y / Math.max(1, root.scrollHeight - vh))})`;
    if (art && hero) {
      const p = clamp(y / hero.offsetHeight);
      art.style.translate = `0 ${p * 120}px`;
      art.style.opacity = 1 - p * 0.8;
    }
  };
  const request = () => { if (!frame) frame = requestAnimationFrame(draw); };
  window.addEventListener("scroll", request, { passive: true });
  window.addEventListener("resize", request);
  draw();

  if (!fine) return;

  /* 3. Pointer: a soft light follows the cursor across each service card */
  $$(".svc article, .hh-path").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty("--x", `${e.clientX - r.left}px`);
      card.style.setProperty("--y", `${e.clientY - r.top}px`);
    });
  });

  /* 4. Buttons lean towards the pointer */
  $$(".btn, .nav-cta").forEach((el) => {
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      el.style.translate = `${(e.clientX - r.left - r.width / 2) * 0.18}px ${(e.clientY - r.top - r.height / 2) * 0.3}px`;
    });
    el.addEventListener("pointerleave", () => { el.style.translate = ""; });
  });
})();
