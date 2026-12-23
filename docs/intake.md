# Intake Tjoepbiljart

Datum: 2026-12-23. Versie: v0.17.0 (`main`, 1bcd941). Aan de game is niets gewijzigd.

## Stand in 5 punten (ergste eerst)

1. **Online spelen ligt plat.** Het Supabase-project staat op `INACTIVE` (gepauzeerd); de host bestaat niet in DNS.
2. **De dagelijkse ping voorkomt dat niet.** Hij faalt al sinds 25 november, elke dag.
3. **De Privacy-link bij "Play online" is bijna onleesbaar** (contrast 1,7 tot 2,0; nodig is 4,5).
4. **Op heel smalle telefoons (320 px) overlappen knoppen**; de scorebordnamen raken al bij 390 px in de knel.
5. **De basis is gezond**: 52 tests groen, 0 bekende kwetsbaarheden, snel geladen, 60 fps.

## Bevindingen

### P0 kapot

- **Online cafés onbereikbaar.** `src/net/supa.ts`, project `fikiiwkgyiljsnxcaagj`. Spelers zien na het wachten een fout.
  Oplossing: project herstellen in Supabase.

### P1 ernstig

- **Keepalive werkt niet betrouwbaar.** `.github/workflows/keepalive.yml`. De ping lukte op 24 november om 20:13 UTC,
  en op 25 november om 17:10 UTC was de host al onvindbaar. Eén geslaagde ping per dag hield het project dus niet
  aantoonbaar wakker. Oorzaak onbekend: de logs van 17 tot 24 november zijn niet meer op te halen.
  Eerst in het Supabase-dashboard kijken waarom en wanneer er gepauzeerd is, dan pas de workflow aanpassen.
- **Privacy-link onleesbaar.** `html/views/online.html`, `.c-note` in `styles/components/_field.scss`. De link heeft geen
  eigen kleur en krijgt de standaardkleur van de browser voor een donkere pagina (`rgb(158, 158, 255)`) op crème.
  WCAG 1.4.3. Oplossing: linkkleur uit de tokens.

### P2 hinderlijk

- **Overlap op 320 px.** De bedieningsbalk ligt 14 x 38 px over de knop Reset van het effect (`#spinReset`, `#btnKnock`).
- **Scorebord te krap.** Op 320 px staat de score over de naam, op 390 px raken ze elkaar.
- **Misleidende tekst als online plat ligt.** Er staat "No open cafés right now. Open yours and be the first." naast
  "Check your connection", terwijl de verbinding van de speler in orde is. `src/ui/cafe-online.ts`, `src/net/supa.ts`.
- **404-link gaat fout op diepere adressen.** `404.html:84` gebruikt `./`: vanaf `/BumperPool/a/b` kom je op
  `/BumperPool/a/`, opnieuw een 404. Oplossing: `/BumperPool/`.
- **Huidskleuren heten "Skin #f3d2b8"** voor schermlezers (`src/ui/maker.ts`). Oplossing: echte kleurnamen, vertaald.

### P3 detail

- Winkel: op telefoons kan het toetsenbord niet in de scrollende lijst als alles uitgeschakeld is (`#shopGrid`, axe).
- De tekst zegt "press Done", de knop heet "Save player" (`html/views/me.html:4` en `:49`).
- De platenkaart bedekt op een liggende telefoon 4,8 s de knop "Save player". Klikken werkt er wel doorheen.
- Kleine tikdoelen: kleurstalen 30 px, "Got it" en "Reset" 28 px hoog. Boven de AA-grens van 24, onder de 44 van webcraft.
- Linkpreview: `og:url`, `og:locale` en `og:image:alt` ontbreken, net als een `apple-touch-icon`.

## Metingen

| Wat                                                            | Resultaat                                    |
| -------------------------------------------------------------- | -------------------------------------------- |
| Typecheck, 52 tests, build, prettier, vertalingen, `bun audit` | groen                                        |
| axe-core, 12 schermen op 4 maten                               | 1 soort overtreding (`#shopGrid`)            |
| Laden live, desktop                                            | LCP 1,3 s, CLS 0, 575 kB                     |
| Laden live, telefoon (4x trage CPU, 1,6 Mbit/s)                | LCP 1,4 s, volledig geladen 3,7 s, CLS 0,001 |
| Beeldsnelheid op Intel-GPU                                     | 60 fps in menu en spel                       |
| Live versie                                                    | v0.17.0, zelfde als `main`                   |

Technische score (impeccable-schaal, mijn oordeel): toegankelijkheid 3, snelheid 4, thema 3, responsive 3,
samenhang 4. Totaal **17/20, goed**.

## Niet getest

- Online spelen zelf: kan pas als Supabase weer draait.
- Echte telefoons, Safari en Firefox: alles is gemeten in Chromium met nagebootste schermen.
- De automatische contrastcheck gaf op elk scherm twijfelgevallen (tekst op textuur). Alleen de Privacy-link is nagerekend.
- Verhaal, freeplay, instellingen, tap-dialoog en een volledige match; volledige toetsenbordronde; echte schermlezer.
- Jury-score, Lighthouse, impeccable-detector en de scan op verouderde patronen zijn niet gedraaid.

## Voorstel

**Opruimen, niet verhuizen.** De stack blijft (three.js, bun, GitHub Pages). Eerst online herstellen, dan één kleine
release v0.17.1 met de P1- en P2-punten.

## Opvolging (zelfde dag)

Punt 1 tot 5 zijn opgelost op branch `claude/v0.17.1`; zie `PLAN.md`. De onlinetest bracht twee extra fouten aan het licht
in `src/net/online.ts`, allebei hersteld: een gast kreeg soms "No café is open" bij een bestaand café, en een nieuwkomer
kon de stoelen herverdelen en zo een speler van tafel duwen. Blinde juryscore: 7,3 op 10.
