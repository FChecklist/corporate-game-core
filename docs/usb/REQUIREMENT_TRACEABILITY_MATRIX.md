# Requirement traceability matrix: Common parts (12 Dec 2026)

| Req | Requirement | Implementation | Test | Status |
|---|---|---|---|---|
| C1 | Wording used by Bingo matches owner-approved text | packages/wording/src/bingo.ts, legal.ts | tests in corporate-bingo (billing and pages tests) | BUILT; Bingo pins by test |
| C2 | Billing sentence matches live Housie 2.3 | corporate-bingo packages/billing/src/index.ts | corporate-bingo packages/billing/test/billing.test.ts | LIVE in Bingo 1.8.10 (PR 31) |
| C3 | Claims device binding | not a Common part | n/a | NOT LIVE (Bingo audit PR 30) |
