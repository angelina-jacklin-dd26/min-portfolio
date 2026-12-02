// Karusellen på Cases: startar på samma scrollposition som i Figma och
// tar aldrig slut. Efter sista projektet kommer det första igen, åt båda hållen.
// Utan JavaScript börjar den vid första bilden och slutar vid den sista.

const carousel = document.querySelector(".carousel");
const list = carousel?.querySelector(".carousel__list");

if (carousel && list) {
  const originals = [...list.children];
  const count = originals.length;

  // Två kopior av korten ovanför och två under. De riktiga korten ligger i mitten.
  const COPIES = 2;
  const makeCopy = () =>
    originals.map((card) => {
      const copy = card.cloneNode(true);
      // Kopiorna går att se och klicka på, men skärmläsare och tabb hoppar över dem.
      copy.setAttribute("aria-hidden", "true");
      copy.querySelectorAll("a").forEach((link) => link.setAttribute("tabindex", "-1"));
      return copy;
    });

  for (let i = 0; i < COPIES; i++) {
    list.prepend(...makeCopy());
    list.append(...makeCopy());
  }

  const cards = [...list.children];
  const middle = COPIES * count;

  // Ett varv: avståndet mellan ett kort och samma kort i nästa uppsättning.
  // Mäts på kort som inte är öppna, eftersom ett öppet kort är högre.
  const lap = () => {
    const closed = cards.findIndex((card, i) => i >= middle && !isOpen(card) && !isOpen(cards[i + count]));
    return cards[closed + count].offsetTop - cards[closed].offsetTop;
  };

  const isOpen = (card) => card?.matches(":hover, :has(:focus-visible), .case-card--open");

  // Startpositionen räknas från första riktiga kortet.
  if (window.matchMedia("(max-width: 767.98px)").matches) {
    // Mobil: andra bilden börjar 5,5 px från skärmens överkant, delvis under navigationen.
    carousel.scrollTop = originals[1].offsetTop - 5.5;
  } else {
    // Startpositionen är mätt vid 1440 px och växer med sidan över det.
    const scale = parseFloat(getComputedStyle(document.documentElement).fontSize) / 16;
    carousel.scrollTop = originals[0].offsetTop + (Number(carousel.dataset.startScroll) || 0) * scale;
  }

  // Ett kort som ändrar höjd ovanför det synliga området skulle knuffa allt
  // på skärmen. Det händer när ett öppet kort stängs efter ett hopp, och
  // då flyttas scrollen lika mycket så att inget rör sig.
  const heights = new Map(cards.map((card) => [card, card.offsetHeight]));
  const cardObserver = new ResizeObserver((entries) => {
    let shift = 0;
    for (const { target } of entries) {
      const height = target.offsetHeight;
      if (target.offsetTop + height <= carousel.scrollTop) shift += height - heights.get(target);
      heights.set(target, height);
    }
    if (shift) carousel.scrollTop += shift;
  });
  cards.forEach((card) => cardObserver.observe(card));

  // Kortet som hölls öppet av ett hopp stängs när musen lämnar det
  // eller hamnar över ett annat kort.
  let heldOpen = null;
  const release = () => {
    heldOpen?.classList.remove("case-card--open");
    heldOpen = null;
  };
  carousel.addEventListener("mouseover", (event) => {
    if (event.target.closest(".case-card") !== heldOpen) release();
  });
  carousel.addEventListener("mouseleave", release);

  // Hoppar ett antal varv utan att något på skärmen syns flytta sig.
  // Kortet mitt i bild byts mot samma kort i en annan uppsättning, och är
  // det öppet öppnas det nya direkt, utan övergång.
  const jump = (laps) => {
    const view = carousel.getBoundingClientRect();
    const centre = view.top + view.height / 2;
    const openIndex = cards.findIndex((card) => isOpen(card));
    const anchorIndex =
      openIndex >= 0 ? openIndex : cards.findIndex((card) => card.getBoundingClientRect().bottom >= centre);
    const anchor = cards[anchorIndex];
    const target = cards[anchorIndex - laps * count];
    if (!anchor || !target) return;

    const before = anchor.getBoundingClientRect().top;

    carousel.classList.add("carousel--instant");
    if (isOpen(anchor)) {
      release();
      heldOpen = target;
      target.classList.add("case-card--open");
    }

    carousel.scrollTop += target.getBoundingClientRect().top - before;
    heights.forEach((_, card) => heights.set(card, card.offsetHeight));

    requestAnimationFrame(() =>
      requestAnimationFrame(() => carousel.classList.remove("carousel--instant"))
    );
  };

  // Hur många varv scrollen är från de riktiga korten.
  const lapsFromMiddle = () => {
    const distance = carousel.scrollTop - cards[middle].offsetTop;
    return Math.round(distance / lap());
  };

  // Under scroll hoppar karusellen bara om den närmar sig en ände, så att
  // en pågående svepning på mobil inte bryts. När scrollen stannar läggs den
  // tillbaka på de riktiga korten.
  const nearEdge = () => {
    const margin = lap() / 2;
    return (
      carousel.scrollTop < margin ||
      carousel.scrollTop + carousel.clientHeight > carousel.scrollHeight - margin
    );
  };

  const recentre = () => {
    const laps = lapsFromMiddle();
    if (laps) jump(laps);
  };

  let idle;
  carousel.addEventListener(
    "scroll",
    () => {
      if (nearEdge()) recentre();
      if (!("onscrollend" in window)) {
        clearTimeout(idle);
        idle = setTimeout(recentre, 150);
      }
    },
    { passive: true }
  );
  carousel.addEventListener("scrollend", recentre);
}
