# Plan: portfolio i HTML och CSS

Portfolio med Cases, About, Contact och fem projektsidor, byggd i HTML och vanlig CSS, med JavaScript bara där det behövs.
Designen i Figma är facit: [angelina-jacklin__portfolio](https://www.figma.com/design/UhbdoY6mVqRC1uVeWqo2iE/angelina-jacklin__portfolio).

## Beslut

| Område | Beslut |
| --- | --- |
| Sidor | Cases (`index.html`), About (`about.html`), Contact (`contact.html`) och projektsidor i `projects/` |
| Startsida | Figmas startsida byggs inte. Cases är start och loggan länkar dit |
| Stora skärmar | Över 1440 px växer hela sidan i samma proportion som desktopramen. Alla mått är i rem och grundstorleken är `100vw / 90`, alltså 16 px vid 1440 px |
| Mobil | Under 768 px. Mobilmeny i helskärm, Cases utan rubrik och hover med lodrät Contact me, och About, Contact och projektsidorna i en kolumn |
| Karusell | Vertikal scroll som tar slut vid sista bilden |
| Hover | Bilden växer, grannarna flyttas undan och text visas bredvid bilden |
| View project-länkar | Leder till var sin projektsida. Hela kortet är klickbart |
| Innehåll | Platshållare från Figma, byts i ett eget steg |
| Repo | Lokalt git-repo, en commit per steg. GitHub kan läggas till senare |
| Kontaktrad | E-postadressen centreras exakt, en medveten avvikelse från Figma |
| About | Introtext 164 px från toppen. Namn och kvadratisk bild står i mitten av sidan, minst 64 px under texten. Längst ner står en pil som fäller upp kontaktraden med LinkedIn och CV, 24 px från underkanten på desktop och 16 px på mobil, utan att något annat flyttar sig. Sidan scrollar under 690 px höjd |
| Contact | Namn och samma bild som About, 2 px över mitten. Under bilden en centrerad stapel 32 px ner: Contact me, e-post och telefon. Ikonerna och CV ligger centrerade 24 px från underkanten. Scrollar under 620 px höjd |
| Cases-kort | Spänner två gridkolumner från kolumn 6, alltid 4:5. Hover-bilden är 288×360 px vid 1440 px och skalar i samma proportion |
| Projektsidor | En sida per projekt i `projects/`. Övre bilden är rummet i 16:9, halvbilderna är stubben och handen. Faktaraderna är 69 px och e-postadressen centreras exakt. Mobilen använder samma bilder som desktop |
| Toningar | 121 px höga, fasta i karusellens över- och underkant och lika breda som hela karusellen. Behålls på desktop och mobil, trots att de är dolda i Figma |
| Scroll | Cases ryms alltid på skärmen och bara karusellen scrollar. Projektsidorna scrollar |

## Designsystem från Figma

- **Typsnitt:** Onest Regular.
- **Textstorlekar:** heading 49 px, subheading 25 px, link-sm 20 px, body 16 px.
- **Färg:** text `#000000`, bakgrund vit.
- **Grid:** 12 kolumner, marginal 16 px, gap 16 px.
- **Desktopram:** 1440 × 900 px.

## Figma-noder

| Del | Desktop | Mobil |
| --- | --- | --- |
| Cases | `132:424` | `166:2496` |
| About | `140:1082` | `166:2887` |
| Contact | `159:2244` | `166:2837` |
| Projektsida | `140:942` | `166:2511` |
| Navigation | `32:88` | `32:87`, öppen `32:135` |
| Case-kort | `73:354`, hover `73:356` | saknas |
| Karusell | `73:417` | saknas |
| CV-grid | `73:998` | saknas |

## Publicering

GitHub Pages låter webbläsare spara filer i 10 minuter. Därför har alla CSS- och JS-länkar ett versionsnummer, till exempel `css/pages.css?v=2026-11-30-3`. Byt numret i alla HTML-filer när CSS eller JS ändras, så att besökare får de nya filerna direkt.

## Filstruktur

```text
index.html
about.html
contact.html
css/
  tokens.css      variabler från Figma
  base.css        reset, typografi, grid
  components.css  navigation, länkar, kort
  pages.css       sidspecifik layout
js/
  carousel.js     karusellens startposition
  nav.js          mobilmeny
assets/
  images/
  icons/
```

## Steg

Varje steg avslutas med en jämförelse mot Figma och en commit. Vi går vidare när du har godkänt steget.

- [x] **0. Plan och repo.** Frågor besvarade, plan skriven, repo skapat.
- [x] **1. Grund.** Filstruktur, tokens, reset, typsnitt, grid samt export av bilder och ikoner.
- [x] **2. Navigation.** Desktop och länkstatus, delad på alla tre sidor.
- [x] **3. Cases: layout.** Fast rubrik och vertikalt scrollbar bildkolumn.
- [x] **4. Cases: hover.** Växande bild, text bredvid och en mjuk övergång på 250 ms. Figma-prototypen byter läge direkt, vilket går att få genom att sätta `--card-transition` till `0ms`.
- [x] **5. About.** Rubrik, namn, intro, bilder och CV-grid.
- [x] **6. Contact.** Namn, bild, sociala ikoner och kontaktuppgifter.
- [x] **7. Mellanstorlekar.** Layouten håller från 768 till 2560 px. Figma saknar design för dessa bredder, så anpassningarna utgår från 1440 px-layouten.
- [x] **8. Mobil.** Mobilmeny, Cases, About, Contact och projektsidorna enligt Figma, plus en sista genomgång mot alla åtta ramar.
- [ ] **9. Riktigt innehåll.** Texter, CV, bilder, alt-texter och länkar.
- [ ] **10. Slutkontroll.** Jämförelse mot Figma, tangentbord, tillgänglighet, reducerad rörelse, webbläsare och prestanda.

## Öppna punkter

- **Touch:** skärmar utan hover behöver ett eget beteende för case-texten. Bestäms i mobildesignen.
- **Tangentbord:** hover-läget ska även visas vid fokus, så att View project-länkarna går att nå.
- **Sociala länkar:** Ikonraden har LinkedIn och CV på alla sidor. LinkedIn går till profilen och CV till `assets/cv/cv-angelina-jacklin.pdf`. Båda öppnas i en ny flik.
- **Typsnitt:** Onest laddas från Google Fonts. Överväg att lägga det lokalt i steg 10, eftersom besökares IP-adress annars skickas till Google.
- **Kontaktuppgifter:** bekräfta att telefonnummer och e-post ska vara synliga innan sidan publiceras.
