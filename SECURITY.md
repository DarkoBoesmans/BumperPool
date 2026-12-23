# Security

Tjoepbiljart is a static page without accounts. Only online play sends anything: the name you type, your look and the game go to the others in the café through Supabase Realtime, which stores none of it.

## Report a problem

Use the repository's **Security** tab, **Report a vulnerability**, so it stays private until it is fixed. Please do not open a public issue for it.

## What is in place

- A Content Security Policy on the published site: only the game's own scripts, styles, images and fonts load
- Every online message is checked before it reaches the game (`src/net/sane.ts`); cafés are public channels, so anyone with the code can walk in
- Everything put on the page with `innerHTML` is escaped, and translations only ever go in as text
- The frame loop survives a bad frame, so one error never freezes the game
- The console handle `tjoepbiljart` only exists on a local build
- GitHub Actions are pinned to commits with read-only permissions by default; Dependabot keeps them and the dev tools current
- Secret scanning with push protection is on for the repository

## Out of scope

Progress lives in your own browser's local storage. Changing it there only changes your own game.
