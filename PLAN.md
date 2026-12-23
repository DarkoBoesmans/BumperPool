# Plan: Tjoepbiljart

Level: Showcase-game, eigen stack (geen Next.js of Payload) · Start: bestaand project

## Volgende stap

Darko: de PR van v0.17.1 mergen. De fixes staan pas live na de merge.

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
- [ ] 2b. Volgende release: juryfixes 1 tot 10 (`.jury/tjoepbiljart-local/scorecard.md`, lokaal)
  - [ ] Eerlijke melding als online plat ligt (drie talen)
  - [ ] Namen voor de huidskleuren (drie talen)
- [ ] 3. P3-punten uit de intake
- [ ] 4. PR #12 (Dependabot) testen; die raakt ook `@supabase/realtime-js`, dus pas na fase 1

## Beslissingen

- 2026-12-23 Volledige intake gekozen (optie 1).
- 2026-12-23 Supabase herstellen en punt 1 tot 5 afwerken.

## Open vragen voor Darko

- Welke juryfixes in de volgende release?
