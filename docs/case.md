# Case: Tjoepbiljart

Tekst voor het portfolio. Beeld: `goal.mp4` (13 seconden, bovenaan), `phone.jpg` (menu en spel op een gsm), `../share.jpg`.
Wat tussen [haken] staat, kan alleen Darko invullen. Schrap wat niet klopt.

---

## Tjoepbiljart

**Golfbiljart in de browser, in een bruin café uit het PS2-tijdperk.**

[Speel het spel](https://darkoboesmans.github.io/BumperPool/) · [Bekijk de code](https://github.com/DarkoBoesmans/BumperPool)

| | |
| --- | --- |
| Wat | Browsergame, werkt op computer en gsm |
| Mijn rol | Idee, regie, keuzes en testen |
| Gemaakt met | TypeScript, three.js, SCSS, Supabase Realtime, Claude Code |
| Periode | September tot december 2026 |

### Het idee

Golfbiljart is Belgisch: vijf ballen elk, acht rubberen paaltjes en een doel aan elke kant. [Waarom jij dit spel wilde
maken, in twee zinnen. Speel je het zelf? In welk café?]

Ik wilde meer dan een tafel met ballen. Je komt als nieuwkomer het dorp binnen en verslaat achttien stamgasten, elk in
hun eigen café. Win je, dan komen ze later bij jou aan de toog zitten. Verlies je met 5-0, dan kruip je onder de tafel.

### De keuzes

- **De echte regels.** De scheidsrechter volgt het spelreglement 2026-2027 en legt elke fout uit in gewone taal. Elk
  artikel staat in een lijst, met hoe het spel het toepast.
- **De ballen kloppen.** Wrijving, rol en effect steunen op gepubliceerde metingen, niet op gevoel. Waar een getal geschat
  is, staat dat in de code.
- **Oilsjters.** Het spel spreekt Vlaams, Engels en het dialect van Aalst. Een test bewaakt dat er geen zin ontbreekt.
- **Een eigen gezicht.** Hoekige figuren, korrelig beeld en een warme lamp boven het laken, zoals een spel op de PlayStation 2.
- **Niets verzamelen.** Geen cookies, geen account, geen reclame. Je speler blijft in je eigen browser.

### Wat moeilijk was

**Een biljarttafel op een gsm.** De tafel is lang, het scherm smal, en je vinger ligt op de bal. De knoppen staan nu naast
de tafel en de camera zoekt zelf de plaats die overblijft. De menu's passen op elk scherm zonder te scrollen, vanaf
320 pixels breed.

**Samen spelen zonder iets te bewaren.** Een café is een code van vier letters. De spelers sturen elkaar de stand, en er is
geen databank. Bij het testen met drie browsers bleek dat een nieuwkomer een speler van zijn stoel kon duwen. Dat is opgelost.

**Eerlijk zijn als iets niet werkt.** Eerst stond er "geen open cafés", ook als de server plat lag. Nu zegt het spel wat er
aan de hand is, en aan wie het ligt. Wie het spel op het beginscherm zet, speelt ook zonder internet verder.

### Hoe ik met AI werkte

Ik bouwde dit met Claude Code. Claude schreef het grootste deel van de code. Ik bepaalde wat het spel moest zijn, wat goed
genoeg was en wat eruit moest. [Eén voorbeeld van iets dat jij hebt afgekeurd of omgegooid.]

Wat ik daaruit leerde: AI maakt snel iets dat werkt, maar niet vanzelf iets dat klopt. Daarom staan er vaste regels in het
project, controleren automatische tests de spelregels en de vertalingen, en komt een nieuwe versie pas online nadat ik ze
goedkeur.

### In cijfers

- 18 stamgasten, elk met een eigen tafel en een eigen trofee
- 3 talen, ruim 1.200 teksten
- 61 automatische tests
- 60 beelden per seconde op een laptop met een gewone Intel-chip
- 0 cookies

### Wat ik nu anders zou doen

[Eén eerlijke zin. Bijvoorbeeld: vroeger op een echte gsm testen, met mensen die golfbiljart niet kennen.]
