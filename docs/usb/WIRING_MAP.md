# Wiring map: Common parts (12 Dec 2026)

- corporate-bingo imports the Common packages (core, wording, bingo rules) from corporate-game-core; check the import in corporate-bingo before any change to these files.
- packages/wording/src/bingo.ts and legal.ts feed the wording used in corporate-bingo (Terms and billing sentences are pinned by tests there).
- Billing (packages/billing) is in corporate-bingo only, not in game-core.
- Manifest (packages/manifest/src/games.ts) lists the games; no live check done in this register.
