# Plan: Tjoepbiljart

Level: Showcase-game, eigen stack (geen Next.js of Payload) · Start: bestaand project

## Volgende stap

Darko: PR #13 (v0.17.1) mergen. Daarna de PR van v0.17.2.

## Fases

- [x] 0. Intake (`docs/intake.md`)
- [x] 1. Online terug
  - [x] Supabase-project hersteld (2026-12-23)
  - [x] Oorzaak: Supabase vraagt een paar databaseverzoeken per dag, de workflow deed er één
  - [x] Keepalive: drie verzoeken, vier keer per dag (werkt pas na de merge)
  - [x] Getest met twee en drie browsers; twee fouten bij het binnenkomen gevonden en hersteld
- [ ] 2. Release v0.17.1 (branch `claude/v0.17.1`)
  - [x] Privacy-link leesbaar
  - [x] HUD en scorebord op 320 tot 390 px
  - [x] 404-link
  - [ ] Commit, PR, merge door Darko
  - [ ] Na een week controleren of Supabase wakker is gebleven
- [ ] 2b. Release v0.17.2 (branch `claude/v0.17.2`)
  - [x] Vijf jurypunten: muziekkaartje, logo, titelcamera, Press start, 404
  - [x] Eén stijl voor 404, geen JavaScript, geen WebGL en een crash bij het opstarten
  - [x] Linkvoorbeeld: nieuwe afbeelding, titels, beschrijvingen, iconen, JSON-LD
  - [ ] Commit, PR, merge door Darko
  - [ ] Na de merge: de link in WhatsApp sturen en het voorbeeld bekijken
- [ ] 2c. Daarna: overige juryfixes (`.jury/tjoepbiljart-local/scorecard.md`, lokaal)
  - [ ] Eerlijke melding als online plat ligt (drie talen)
  - [ ] Namen voor de huidskleuren (drie talen)
- [ ] 3. P3-punten uit de intake
- [ ] 4. PR #12 (Dependabot) testen; die raakt ook `@supabase/realtime-js`, dus pas na fase 1

## Beslissingen

- 2026-12-23 Volledige intake gekozen (optie 1).
- 2026-12-23 Supabase herstellen en punt 1 tot 5 afwerken.

## Open vragen voor Darko

- Welke juryfixes in de volgende release?
