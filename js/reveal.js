// Projektsidor: bilderna under rummet glider upp och tonas in när de
// kommer in i bild. Utan JavaScript, eller med reducerad rörelse,
// syns bilderna direkt.

const revealImages = document.querySelectorAll(".project-gallery > .project-image:not(.project-image--interior)");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (revealImages.length && "IntersectionObserver" in window && !reduceMotion) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("reveal--visible");
        observer.unobserve(entry.target);
      });
    },
    // Bilden börjar tonas in så fort dess överkant når skärmens nederkant,
    // så att man aldrig scrollar in i en tom yta.
    { threshold: 0 }
  );

  revealImages.forEach((image) => {
    image.classList.add("reveal");
    observer.observe(image);
  });
}
