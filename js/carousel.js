// Startar karusellen på samma scrollposition som i Figma.
// Utan JavaScript börjar den vid första bilden och fungerar ändå.

const carousel = document.querySelector(".carousel");

if (carousel) {
  carousel.scrollTop = Number(carousel.dataset.startScroll) || 0;
}
