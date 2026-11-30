// Mobilmenyn: knappen öppnar och stänger länklistan.
// Utan JavaScript syns knappen inte och länkarna visas som på desktop.

const header = document.querySelector(".site-header");
const toggle = document.querySelector(".site-nav__toggle");

if (header && toggle) {
  header.classList.add("site-header--js");

  const setOpen = (open) => {
    header.classList.toggle("site-header--open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Stäng meny" : "Öppna meny");
  };

  toggle.addEventListener("click", () => {
    setOpen(toggle.getAttribute("aria-expanded") !== "true");
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && header.classList.contains("site-header--open")) {
      setOpen(false);
      toggle.focus();
    }
  });

  // Stäng menyn om fönstret blir brett nog för desktopnavigationen.
  window.matchMedia("(min-width: 768px)").addEventListener("change", (event) => {
    if (event.matches) setOpen(false);
  });
}
