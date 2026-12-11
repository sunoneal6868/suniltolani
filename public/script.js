const WHATSAPP = document.documentElement.dataset.whatsapp || "6281218182841";
const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];

/* Navigation */
const nav = $("#nav");
const menuBtn = $("#menuBtn");
const setMenu = (open) => {
  nav.classList.toggle("open", open);
  menuBtn.setAttribute("aria-expanded", String(open));
  menuBtn.textContent = open ? "Close" : "Menu";
};
menuBtn.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
$$("#menu a").forEach((link) => link.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });

/* Scroll: solid navigation and a slow parallax on the cover photo */
let ticking = false;
const render = () => {
  ticking = false;
  const y = window.scrollY;
  nav.classList.toggle("solid", y > 30);
};
window.addEventListener("scroll", () => {
  if (!ticking) { ticking = true; requestAnimationFrame(render); }
}, { passive: true });
render();

const targets = $$("[data-reveal], [data-wipe]");
document.documentElement.classList.add("js");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("in");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12 });
  targets.forEach((el) => observer.observe(el));
} else {
  targets.forEach((el) => el.classList.add("in"));
}

/* Engagement forms */
const dialog = $("#engage");
const ready = $("#ready");
const preview = $("#preview");
const waLink = $("#waLink");
const copyBtn = $("#copyBtn");
// Dialog titles come from the page, so the owner can edit them in the Studio.
const intents = Object.fromEntries($$("#engage form").map((form) => [form.id.replace("form-", ""), [form.dataset.title, form.dataset.subtitle]]));
let current = "consult";
// A button can retitle the form it opens, and the message it sends, such as the podcast guest invite.
const defaults = new Map($$("#engage form").map((form) => [form, { header: form.dataset.header, opening: form.dataset.opening }]));

const show = (name) => {
  current = name;
  $("#engage-title").textContent = intents[name][0];
  $("#engage-sub").textContent = intents[name][1];
  ready.hidden = true;
  defaults.forEach((d, form) => Object.assign(form.dataset, d));
  Object.keys(intents).forEach((key) => {
    $(`#form-${key}`).hidden = key !== name;
    $(`#tab-${key}`).setAttribute("aria-selected", String(key === name));
  });
};

const openDialog = (name) => {
  setMenu(false);
  show(name);
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
};

if (typeof dialog.showModal === "function") {
  $$("[data-open]").forEach((trigger) => {
    trigger.addEventListener("click", (e) => {
      e.preventDefault();
      const { open, situation, area, type, format, dialogTitle, dialogSubtitle, messageHeader, messageOpening } = trigger.dataset;
      openDialog(open);
      const form = $(`#form-${open}`);
      if (dialogTitle) $("#engage-title").textContent = dialogTitle;
      if (dialogSubtitle) $("#engage-sub").textContent = dialogSubtitle;
      if (messageHeader) form.dataset.header = messageHeader;
      if (messageOpening) form.dataset.opening = messageOpening;
      if (situation) form.elements.Situation.value = situation;
      if (area) form.elements.Area.value = area;
      if (type) form.elements.Type.value = type;
      if (format) form.elements.Format.value = format;
    });
  });
  // Shareable links such as suniltolani.com/#speak
  const fromHash = () => {
    const name = location.hash.slice(1);
    if (Object.hasOwn(intents, name)) openDialog(name);
  };
  window.addEventListener("hashchange", fromHash);
  fromHash();
} else {
  $$("[data-open]").forEach((trigger) => trigger.addEventListener("click", () => window.open(`https://wa.me/${WHATSAPP}`, "_blank", "noopener")));
}

$$("[data-tab]").forEach((tab) => tab.addEventListener("click", () => show(tab.dataset.tab)));
$("#closeEngage").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (e) => { if (e.target === dialog && e.offsetX < 0) dialog.close(); });
dialog.addEventListener("close", () => {
  if (location.hash.slice(1) in intents) history.replaceState(null, "", location.pathname + location.search);
});

// Asterisks make text bold inside WhatsApp.
const compose = (form) => {
  const answers = [...new FormData(form)]
    .map(([label, value]) => [label, String(value).trim()])
    .filter(([, value]) => value)
    .map(([label, value]) => `*${label}:* ${value}`);
  return [
    `*${form.dataset.header}*`,
    "_via suniltolani.com_",
    "",
    `Halo Sunil, ${form.dataset.opening}`,
    "",
    ...answers,
  ].join("\n");
};

$$("#engage form").forEach((form) => {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    // Treat spaces-only answers as empty.
    const blank = $$("[required]", form).find((field) => !field.value.trim());
    if (blank) { blank.value = ""; form.reportValidity(); return; }
    const message = compose(form);
    const url = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;
    preview.textContent = message;
    waLink.href = url;
    copyBtn.textContent = "Copy message";
    form.hidden = true;
    ready.hidden = false;
    ready.focus();
    window.open(url, "_blank", "noopener");
  });
});

$("#editBtn").addEventListener("click", () => show(current));
copyBtn.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(preview.textContent);
    copyBtn.textContent = "Copied";
  } catch {
    copyBtn.textContent = "Select the text above to copy";
  }
});

/* Interview playlist: the YouTube player loads only when someone presses play */
$$(".poster").forEach((poster) => poster.addEventListener("click", () => {
  const frame = document.createElement("iframe");
  frame.src = `https://www.youtube-nocookie.com/embed/videoseries?list=${poster.dataset.playlist}&autoplay=1`;
  frame.title = "Sunil Tolani interview playlist on YouTube";
  frame.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
  frame.referrerPolicy = "strict-origin-when-cross-origin";
  frame.allowFullscreen = true;
  poster.replaceWith(frame);
  frame.focus();
}));

$("#year").textContent = new Date().getFullYear();
