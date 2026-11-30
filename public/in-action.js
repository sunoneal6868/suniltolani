/* In Action gallery.
   Hidden until in-action.json says "published": true and lists at least one photo.
   To look at it before publishing, add ?preview=in-action to the address. */
(async () => {
  const section = document.getElementById("in-action");
  if (!section) return;
  const preview = new URLSearchParams(window.location.search).get("preview") === "in-action";

  let data;
  try {
    const response = await fetch("in-action.json", { cache: "no-cache" });
    if (!response.ok) return;
    data = await response.json();
  } catch {
    return;
  }
  const photos = (Array.isArray(data.items) ? data.items : []).filter((item) => item && item.photo);
  const published = data.published === true && photos.length > 0;
  if (!published && !preview) return;

  const make = (tag, text, className) => {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    if (className) node.className = className;
    return node;
  };
  const slots = Array.from({ length: 5 }, () => ({ title: "Event name", type: "Speaking", place: "City" }));
  const gallery = section.querySelector(".gallery");

  (photos.length ? photos : slots).forEach((item) => {
    const entry = make("li");
    const figure = make("figure");
    if (item.photo) {
      const image = make("img");
      image.src = item.photo;
      image.alt = item.alt || item.title || "Sunil Tolani in action";
      image.loading = "lazy";
      figure.append(image);
    } else {
      figure.append(make("span", "Photo goes here", "slot"));
    }
    const caption = make("figcaption");
    if (item.title) caption.append(make("h3", item.title));
    const detail = [item.type, item.place].filter(Boolean).join(" · ");
    if (detail) caption.append(make("p", detail));
    figure.append(caption);
    entry.append(figure);
    gallery.append(entry);
  });

  if (!published) section.querySelector(".head p").textContent = "Preview only. Visitors cannot see this section yet.";
  document.querySelectorAll("[data-in-action]").forEach((node) => { node.hidden = false; });

  if (document.documentElement.classList.contains("js") && "IntersectionObserver" in window) {
    const seen = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add("in");
      seen.unobserve(e.target);
    }), { threshold: 0.12 });
    [...gallery.children].forEach((entry) => {
      entry.setAttribute("data-reveal", "");
      seen.observe(entry);
    });
  }

  if (window.location.hash === "#in-action") section.scrollIntoView();
})();
