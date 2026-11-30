const WHATSAPP = "6281287770687";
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

/* Masthead: set the name to span the full width, like a magazine cover */
const masthead = $("#masthead");
const fit = () => {
  if (window.innerWidth <= 1040) { masthead.style.fontSize = ""; return; }
  const style = getComputedStyle(masthead.parentElement);
  const room = masthead.parentElement.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
  masthead.style.fontSize = "100px";
  const used = $$("span", masthead).reduce((sum, span) => sum + span.offsetWidth, 0) + 24;
  masthead.style.fontSize = `${Math.min((room / used) * 100, window.innerHeight * 0.27)}px`;
};
fit();
document.fonts.ready.then(fit);
window.addEventListener("resize", fit);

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
const intents = {
  consult: ["Consult with me", "Tell me where you are. The more honest the answer, the more useful the first conversation."],
  speak: ["Invite me to speak", "Share the room, the date and what people should leave with."],
  collaborate: ["Collaborate with me", "Tell me the idea and why it deserves to exist."],
};
let current = "consult";

const show = (name) => {
  current = name;
  $("#engage-title").textContent = intents[name][0];
  $("#engage-sub").textContent = intents[name][1];
  ready.hidden = true;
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
      const { open, situation, area, type } = trigger.dataset;
      openDialog(open);
      const form = $(`#form-${open}`);
      if (situation) form.elements.Situation.value = situation;
      if (area) form.elements.Area.value = area;
      if (type) form.elements.Type.value = type;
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

const compose = (form) => {
  const lines = [...new FormData(form)]
    .map(([label, value]) => [label, String(value).trim()])
    .filter(([, value]) => value)
    .map(([label, value]) => `${label}: ${value}`);
  return [`Halo Sunil, ${form.dataset.intent} from suniltolani.com`, "", ...lines].join("\n");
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

$("#year").textContent = new Date().getFullYear();
