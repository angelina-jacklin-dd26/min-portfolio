// Startar karusellen på samma scrollposition som i Figma.
// Utan JavaScript börjar den vid första bilden och fungerar ändå.

const carousel = document.querySelector(".carousel");

if (carousel) {
  if (window.matchMedia("(max-width: 767.98px)").matches) {
    // Mobil: andra bilden börjar 5,5 px från skärmens överkant, delvis under navigationen.
    const secondCard = carousel.querySelectorAll(".case-card")[1];
    carousel.scrollTop = secondCard ? secondCard.offsetTop - 5.5 : 0;
  } else {
    carousel.scrollTop = Number(carousel.dataset.startScroll) || 0;
  }
}
