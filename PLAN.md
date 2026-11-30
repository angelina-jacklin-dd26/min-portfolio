# Plan: portfolio i HTML och CSS

Portfolio med Cases, About, Contact och fem projektsidor, byggd i HTML och vanlig CSS, med JavaScript bara där det behövs.
Designen i Figma är facit: [angelina-jacklin__portfolio](https://www.figma.com/design/UhbdoY6mVqRC1uVeWqo2iE/angelina-jacklin__portfolio).

## Beslut

| Område | Beslut |
| --- | --- |
| Sidor | Cases (`index.html`), About (`about.html`), Contact (`contact.html`) och projektsidor i `projects/` |
| Startsida | Figmas startsida byggs inte. Cases är start och loggan länkar dit |
| Mobil | Designas i Figma först. Mobilsteget väntar tills ramarna är klara |
| Karusell | Vertikal scroll som tar slut vid sista bilden |
| Hover | Bilden växer, grannarna flyttas undan och text visas bredvid bilden |
| Läs mer-länkar | Leder till var sin projektsida |
| Innehåll | Platshållare från Figma, byts i ett eget steg |
| Repo | Lokalt git-repo, en commit per steg. GitHub kan läggas till senare |
| Kontaktrad | E-postadressen centreras exakt, en medveten avvikelse från Figma |
| About | Introtext, namn och kvadratisk bild över kolumn 6–7. Kontaktraden ligger 24 px från sidans underkant. Sidan scrollar under 690 px höjd |
| Contact | Namn och samma bild som About. Under bilden en centrerad stapel 29 px ner: Contact me, e-post, telefon, ikoner och CV. Ingen kontaktrad längst ner. Scrollar under 580 px höjd |
| Cases-kort | Spänner två gridkolumner från kolumn 6, alltid 4:5. Hover-bilden är 288×360 px vid 1440 px och skalar i samma proportion |
| Projektsidor | En sida per projekt i `projects/`. Övre bilden följer griddet i 16:9, faktaraderna är 64 px och e-postadressen centreras exakt |
| Toningar | 121 px höga, fasta i karusellens över- och underkant och lika breda som hela karusellen |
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
| Cases | `73:627` | `6:298` (tom) |
| About | `73:789` | `6:301` (tom) |
| Contact | `73:1099` | `6:304` (tom) |
| Navigation | `32:88` | `32:87`, öppen `32:135` |
| Case-kort | `73:354`, hover `73:356` | saknas |
| Karusell | `73:417` | saknas |
| CV-grid | `73:998` | saknas |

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
- [ ] **8. Mobil.** *Väntar på mobildesign.* Mobilmeny och de tre sidorna enligt Figma.
- [ ] **9. Riktigt innehåll.** Texter, CV, bilder, alt-texter och länkar.
- [ ] **10. Slutkontroll.** Jämförelse mot Figma, tangentbord, tillgänglighet, reducerad rörelse, webbläsare och prestanda.

## Öppna punkter

- **Touch:** skärmar utan hover behöver ett eget beteende för case-texten. Bestäms i mobildesignen.
- **Tangentbord:** hover-läget ska även visas vid fokus, så att Läs mer-länkarna går att nå.
- **Sociala länkar:** LinkedIn och Instagram är platshållare tills adresserna finns.
- **Typsnitt:** Onest laddas från Google Fonts. Överväg att lägga det lokalt i steg 10, eftersom besökares IP-adress annars skickas till Google.
- **Kontaktuppgifter:** bekräfta att telefonnummer och e-post ska vara synliga innan sidan publiceras.
