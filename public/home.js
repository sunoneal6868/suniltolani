/* Home page: a soft light follows the pointer across the situation cards. Nothing else moves with the pointer or the scroll. */
if (window.matchMedia("(hover: hover)").matches && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  document.querySelectorAll(".v2-sit").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty("--x", `${e.clientX - r.left}px`);
      card.style.setProperty("--y", `${e.clientY - r.top}px`);
    });
  });
}

/* Photos sit in black and white. On a touch screen a tap brings one back to colour, and a second tap (or a tap on another photo) returns it. */
const BW_PHOTOS = ".j-photo, .v2-stage-photo, .v2-room figure, .v2-feature-moment, .v2-media-photo, .v2-about-photo";
document.addEventListener("click", (e) => {
  const hit = e.target instanceof Element ? e.target.closest(BW_PHOTOS) : null;
  document.querySelectorAll(".in-colour").forEach((el) => { if (el !== hit) el.classList.remove("in-colour"); });
  if (hit) hit.classList.toggle("in-colour");
});

/* The hero photo: colour follows the pointer in a soft circle of light; on a touch screen a tap brings the whole photo to colour. */
const heroPhoto = document.querySelector(".f-photo");
if (heroPhoto) {
  const at = (e) => {
    const r = heroPhoto.getBoundingClientRect();
    heroPhoto.style.setProperty("--mx", `${e.clientX - r.left}px`);
    heroPhoto.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  heroPhoto.addEventListener("pointermove", (e) => { if (e.pointerType !== "touch") { at(e); heroPhoto.classList.add("lit"); } });
  heroPhoto.addEventListener("pointerleave", () => heroPhoto.classList.remove("lit"));
  heroPhoto.addEventListener("click", (e) => { at(e); heroPhoto.classList.toggle("full"); });
}
