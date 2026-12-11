/* Motion layer. The page is complete without this file. */
(() => {
  const root = document.documentElement;
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (calm) return;

  const $ = (s, scope = document) => scope.querySelector(s);
  const $$ = (s, scope = document) => [...scope.querySelectorAll(s)];
  const clamp = (n, min = 0, max = 1) => Math.min(max, Math.max(min, n));
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const wide = window.matchMedia("(min-width: 1041px) and (min-height: 620px)");
  root.classList.add("motion");

  const whenVisible = (els, run, threshold = 0.4) => {
    const io = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      io.unobserve(entry.target);
      run(entry.target);
    }), { threshold });
    els.forEach((el) => io.observe(el));
  };

  /* 1. "Hacking" text: characters scramble, then resolve */
  const glyphs = "ABCDEFGHIJKLMNOPQRSTUVWXYZ#%&/<>*+=?";
  const running = new WeakMap();
  const scramble = (el, text, duration = 900) => {
    cancelAnimationFrame(running.get(el));
    const start = performance.now();
    let last = 0;
    const step = (now) => {
      const t = clamp((now - start) / duration);
      if (now - last > 45 || t === 1) {
        last = now;
        const done = Math.floor(t * text.length);
        el.textContent = [...text].map((ch, i) =>
          i < done || ch === " " || ch === "." ? ch : glyphs[(Math.random() * glyphs.length) | 0]).join("");
      }
      if (t < 1) running.set(el, requestAnimationFrame(step));
    };
    running.set(el, requestAnimationFrame(step));
  };

  const hacker = $("[data-scramble]");
  if (hacker) {
    const word = hacker.textContent;
    const play = () => scramble(hacker, word, 1300);
    whenVisible([hacker], play);
    hacker.parentElement.addEventListener("pointerenter", play);
  }

  const rotator = $("[data-rotate]");
  if (rotator) {
    const roles = rotator.dataset.rotate.split("|");
    let index = 0;
    setInterval(() => {
      if (document.hidden || window.scrollY > window.innerHeight) return;
      index = (index + 1) % roles.length;
      scramble(rotator, roles[index], 800);
    }, 3000);
  }

  /* 2. Headlines rise word by word out of a mask */
  const splitWords = (node, make) => {
    [...node.childNodes].forEach((child) => {
      if (child.nodeType !== Node.TEXT_NODE) return splitWords(child, make);
      child.replaceWith(...child.textContent.split(/(\s+)/).map((part) =>
        part.trim() ? make(part) : document.createTextNode(part)));
    });
  };
  const headings = $$(".mirror-head h2, .head h2, .profile-text h2, .media h2, .writing h2, .hteaser-head h2, .collab-head h2, .work h2");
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
  whenVisible(headings, (h) => h.classList.add("risen"), 0.3);

  /* 3. The pull quote lights up as it is read */
  const quote = $(".profile blockquote");
  const words = [];
  if (quote) {
    splitWords(quote, (part) => {
      const span = document.createElement("span");
      span.className = "lit-word";
      span.textContent = part;
      words.push(span);
      return span;
    });
  }

  /* 4. Scroll-driven scenes, smoothed in one animation loop */
  const progressBar = $(".progress");
  const hero = $(".hero");
  const heroPhoto = $(".hero-photo");
  const mastSpans = $$("#masthead > span");
  const lead = $$(".hero-lead > *");
  const drifts = $$("[data-drift]");
  const pin = $(".v-pin");
  const track = $(".v-pin ul");
  const bar = $(".v-bar i");
  const stage = $(".v-stage");
  const cards = $$(".v-pin li");
  const [prev, next] = $$(".v-nav button");

  let travel = 0;
  let centres = [];
  const measure = () => {
    pin.classList.toggle("horizontal", wide.matches);
    pin.style.height = "";
    track.style.transform = "";
    cards.forEach((card) => { card.style.opacity = card.firstElementChild.firstElementChild.style.translate = card.firstElementChild.firstElementChild.style.scale = ""; });
    if (!wide.matches) { travel = 0; return; }
    travel = Math.max(0, track.scrollWidth - root.clientWidth);
    pin.style.height = `${travel + window.innerHeight}px`;
    centres = cards.map((card) => card.offsetLeft + card.offsetWidth / 2);
  };

  let smooth = window.scrollY;
  let frame = 0;
  const draw = () => {
    const y = window.scrollY;
    smooth += (y - smooth) * (window.__lenis ? 1 : 0.12);
    if (Math.abs(y - smooth) < 0.4) smooth = y;
    const vh = window.innerHeight;

    progressBar.style.transform = `scaleX(${clamp(y / Math.max(1, root.scrollHeight - vh))})`;

    const h = clamp(smooth / hero.offsetHeight);
    if (wide.matches) {
      heroPhoto.style.scale = 1 + h * 0.18;
      heroPhoto.style.opacity = 1 - h * 0.7;
      mastSpans.forEach((span, i) => { span.style.translate = `${(i ? 1 : -1) * h * 18}vw 0`; });
      lead.forEach((el, i) => {
        el.style.translate = `0 ${-h * (60 + i * 40)}px`;
        el.style.opacity = clamp(1 - h * 1.7);
      });
    } else {
      heroPhoto.style.scale = heroPhoto.style.opacity = "";
      [...mastSpans, ...lead].forEach((el) => { el.style.translate = el.style.opacity = ""; });
    }

    drifts.forEach((line) => {
      const box = line.parentElement.getBoundingClientRect();
      const p = clamp((vh - box.top) / (vh + box.height));
      const dir = Number(line.dataset.drift);
      line.style.transform = `translateX(${dir < 0 ? -p * 35 : -35 + p * 35}%) skewX(var(--skew, 0deg))`;
    });

    if (quote) {
      const box = quote.getBoundingClientRect();
      const read = clamp((vh * 0.9 - box.top) / (box.height + vh * 0.2));
      words.forEach((word, i) => word.classList.toggle("lit", read * words.length > i));
    }

    if (travel) {
      const p = clamp((smooth - (pin.getBoundingClientRect().top + y)) / travel);
      track.style.transform = `translate3d(${-p * travel}px, 0, 0)`;
      bar.style.transform = `scaleX(${p})`;
      prev.disabled = p < 0.005;
      next.disabled = p > 0.995;
      // depth: the card in view comes forward, its picture drifting against the direction of travel
      const half = root.clientWidth / 2;
      cards.forEach((card, i) => {
        const away = clamp((centres[i] - p * travel - half) / (half * 2), -1, 1);
        const picture = card.firstElementChild.firstElementChild;
        card.style.opacity = 1 - clamp(Math.abs(away) - 0.28) * 0.9;
        picture.style.translate = `${away * -70}px 0`;
        picture.style.scale = 1.06 - Math.abs(away) * 0.2;
      });
    }

    frame = smooth === y ? 0 : requestAnimationFrame(draw);
  };
  const request = () => { if (!frame) frame = requestAnimationFrame(draw); };

  const relayout = () => { measure(); request(); };
  window.addEventListener("scroll", request, { passive: true });
  window.addEventListener("resize", relayout);
  window.addEventListener("load", relayout);
  document.fonts.ready.then(relayout);
  measure();
  draw();

  /* The rail moves with the page, and also with sideways swipes, dragging and the arrows. */
  const range = () => {
    const top = pin.getBoundingClientRect().top + window.scrollY;
    return [top, top + travel];
  };
  const heading = () => (window.__lenis ? window.__lenis.targetScroll : window.scrollY);
  const goTo = (top) => {
    if (window.__lenis) window.__lenis.scrollTo(top, { programmatic: false, lerp: 0.12 });
    else window.scrollTo({ top, behavior: "instant" });
  };

  stage.addEventListener("wheel", (e) => {
    if (!travel || e.ctrlKey || Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
    const box = pin.getBoundingClientRect();
    if (box.top > window.innerHeight * 0.4 || box.bottom < window.innerHeight * 0.6) return;
    // keeps the browser from reading the swipe as "back" or "forward"
    e.preventDefault();
    e.stopPropagation();
    const [start, end] = range();
    const now = heading();
    const dx = e.deltaX * (e.deltaMode === 1 ? 16 : 1);
    if ((now < start && dx < 0) || (now > end && dx > 0)) return;
    goTo(clamp(now + dx, start, end));
  }, { passive: false });

  let drag = null;
  track.addEventListener("dragstart", (e) => { if (travel) e.preventDefault(); });
  track.addEventListener("pointerdown", (e) => {
    if (!travel || e.pointerType !== "mouse" || e.button !== 0) return;
    const [start, end] = range();
    drag = { x: e.clientX, from: clamp(heading(), start, end), start, end, moved: false };
  });
  window.addEventListener("pointermove", (e) => {
    if (!drag) return;
    const dx = e.clientX - drag.x;
    if (!drag.moved && Math.abs(dx) < 8) return;
    drag.moved = true;
    track.classList.add("dragging");
    goTo(clamp(drag.from - dx * 1.4, drag.start, drag.end));
  });
  const release = () => {
    if (drag && drag.moved) {
      // a drag must not open the card it started on
      const swallow = (e) => { e.preventDefault(); e.stopPropagation(); };
      track.addEventListener("click", swallow, { capture: true });
      setTimeout(() => track.removeEventListener("click", swallow, { capture: true }), 50);
    }
    track.classList.remove("dragging");
    drag = null;
  };
  window.addEventListener("pointerup", release);
  window.addEventListener("pointercancel", release);

  [prev, next].forEach((button) => button.addEventListener("click", () => {
    const [start] = range();
    const step = travel / Math.max(1, cards.length - 1);
    const at = Math.round(clamp(heading() - start, 0, travel) / step);
    goTo(start + clamp((at + Number(button.dataset.step)) * step, 0, travel));
  }));

  // Keyboard users: bring a focused venture into view inside the horizontal scene.
  track.addEventListener("focusin", (e) => {
    if (!travel || !e.target.matches(":focus-visible")) return;
    const item = e.target.closest("li");
    const offset = clamp(item.offsetLeft - parseFloat(getComputedStyle(track).paddingLeft), 0, travel);
    window.scrollTo({ top: pin.getBoundingClientRect().top + window.scrollY + offset });
  });

  if (!finePointer) return;

  /* 5. Pointer: picture preview on roles, tilt on books, magnetic buttons */
  const peek = $(".peek");
  const peekImg = $("img", peek);
  $$(".roles li[data-preview]").forEach((row) => {
    const title = $("h3", row);
    title.addEventListener("pointerenter", () => {
      peekImg.src = row.dataset.preview;
      peek.classList.add("on");
    });
    title.addEventListener("pointermove", (e) => {
      peek.style.translate = `${e.clientX + 28}px ${e.clientY - 250}px`;
    });
    title.addEventListener("pointerleave", () => peek.classList.remove("on"));
  });
  window.addEventListener("scroll", () => peek.classList.remove("on"), { passive: true });

  $$(".shelf .cover, .feature figure").forEach((el) => {
    el.classList.add("tilt");
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      el.style.transform = `perspective(900px) rotateY(${x * 12}deg) rotateX(${-y * 10}deg)`;
    });
    el.addEventListener("pointerleave", () => { el.style.transform = ""; });
  });

  $$(".btn, .nav-cta").forEach((el) => {
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      el.style.translate = `${(e.clientX - r.left - r.width / 2) * 0.18}px ${(e.clientY - r.top - r.height / 2) * 0.3}px`;
    });
    el.addEventListener("pointerleave", () => { el.style.translate = ""; });
  });
})();
