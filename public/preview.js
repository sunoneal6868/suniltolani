/* Live Preview: the Studio sends a message on every change; reload once the draft has autosaved, keeping the place on the page. */
(() => {
  // the Studio only sends changes to a preview that has said it is ready
  if (window.parent && window.parent !== window) window.parent.postMessage({ type: "payload-live-preview", ready: true }, location.origin);
  let wait;
  addEventListener("message", (e) => {
    if (e.origin !== location.origin || !e.data || typeof e.data !== "object") return;
    if (e.data.type !== "payload-live-preview" && e.data.type !== "payload-document-event") return;
    clearTimeout(wait);
    wait = setTimeout(() => {
      sessionStorage.setItem("st-preview-y", String(scrollY));
      location.reload();
    }, 3000);
  });
  const y = Number(sessionStorage.getItem("st-preview-y") || 0);
  const at = new URLSearchParams(location.search).get("at");
  if (!y && at) addEventListener("load", () => {
    const part = document.querySelector(at);
    if (part) scrollTo({ top: part.getBoundingClientRect().top + scrollY - 90, behavior: "instant" });
  });
  if (y) addEventListener("load", () => { (window.__lenis ? window.__lenis.scrollTo(y, { immediate: true }) : scrollTo(0, y)); sessionStorage.removeItem("st-preview-y"); });
  // EN | ID shows the draft in that language, instead of leaving for the public page
  addEventListener("click", (e) => {
    const link = e.target instanceof Element && e.target.closest("[data-lang]");
    if (!link) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    const next = new URL(location.href);
    next.searchParams.set("lang", link.dataset.lang);
    location.replace(next);
  }, true);
  const tag = document.createElement("div");
  tag.className = "preview-tag";
  tag.textContent = "Preview · draft";
  tag.setAttribute("aria-hidden", "true");
  tag.style.cssText = "position:fixed;left:12px;bottom:12px;z-index:200;background:#81252D;color:#F3EFE5;font:600 11px/1 Switzer,Arial,sans-serif;letter-spacing:.12em;text-transform:uppercase;padding:8px 12px;border-radius:999px;pointer-events:none";
  document.body.appendChild(tag);
  // the cookie question is for visitors
  document.querySelector(".consent")?.remove();
})();
