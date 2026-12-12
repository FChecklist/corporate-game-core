# Component register: Common parts (corporate-game-core, billing, wording) (12 Dec 2026)

Status words: LIVE (served now, only where stated), BUILT (in repo, not proven live), NOT VERIFIED. Real paths from the master tree of corporate-game-core. Billing code lives in corporate-bingo (see row 6).

| # | Component | Path | Status | Notes |
|---|---|---|---|---|
| 1 | Core flow | packages/core/src/flow.ts, plugin.ts, index.ts | BUILT | shared by games |
| 2 | Core copy | packages/core/src/copy.ts | BUILT | |
| 3 | Core people and roles | packages/core/src/people.ts, roles.ts | BUILT | |
| 4 | Core prizes and planner | packages/core/src/prizes.ts, planner.ts, prize-planner.ts/.js | BUILT | |
| 5 | Bingo rules package | packages/bingo/src/card.ts, rules.ts, settle.ts, index.ts | BUILT | rules source for the Bingo game |
| 6 | Billing (lives in corporate-bingo) | corporate-bingo packages/billing/src/index.ts | LIVE (Bingo) | not in game-core |
| 7 | Wording package | packages/wording/src/bingo.ts, legal.ts, lines.ts, index.ts | BUILT | legal text only as owner-approved |
| 8 | Manifest | packages/manifest/src/games.ts, schema.ts | BUILT | |
| 9 | Retention and funnel | packages/core/src/retention.ts, funnel.ts | BUILT | |
