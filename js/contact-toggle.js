// About på mobil: pilen fäller ut kontaktuppgifterna under texten.
// Utan JavaScript syns kontaktuppgifterna direkt och pilen döljs.

const page = document.querySelector(".profile-page--about");
const contactToggle = document.querySelector(".contact-toggle");
const contact = document.getElementById("about-contact");

if (page && contactToggle && contact) {
  page.classList.add("profile-page--collapsible");

  contactToggle.addEventListener("click", () => {
    const open = contactToggle.getAttribute("aria-expanded") !== "true";

    page.classList.toggle("profile-page--contact-open", open);
    contactToggle.setAttribute("aria-expanded", String(open));
    contactToggle.setAttribute("aria-label", open ? "Dölj kontaktuppgifter" : "Visa kontaktuppgifter");

    // Visa hela kontaktdelen om den hamnar under skärmens nederkant.
    if (open) {
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      contact.scrollIntoView({ block: "nearest", behavior: reduceMotion ? "auto" : "smooth" });
    }
  });
}
