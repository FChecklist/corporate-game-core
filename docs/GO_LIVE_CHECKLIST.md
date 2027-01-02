# corporate-game-core GO-LIVE CHECKLIST (REG-S1381 evidence pass, 31 Dec 2026)

Rule: a row is ticked only with evidence named here. Nothing in this file is a pass that was not seen.
Legend: `[x]` proven by the named check on the exact head stated; `[~]` partly proven (scope stated); `[ ]` NOT CHECKED or NOT DONE (reason given); `[-]` not applicable (reason given).

## Status on 31 Dec 2026 (read this first)
- Checked: git HEAD 5d0add3 on main (the default branch); CI run 52166569621 (test workflow) succeeded on that head; README and folder structure read.
- Not checked: any live site (this is a library, not a deployed page); the register.
- CI scope: only tests/luckydraw-owner and tests/core-owner run in CI (KEPT_TESTS). The other five test folders exist but are not run.
- Rows A-N follow the games' master go-live checklist (corporate-bingo/docs/GO_LIVE_CHECKLIST.md). Rows are kept here even when they do not apply, so each has a reason.

## A. Identity and lists
- [ ] A1 Employee ID cleaner: NFKC, uppercase, A-Z 0-9 only, 30-character cap, empty refused in plain words
  - NOT CHECKED: README says the ID rules come from Tambola into packages/core. No NFKC or ID-cleaner test was found in tests/ or packages/ (search 31 Dec 2026).
- [ ] A2 ID cleaner used on every path that takes an ID
  - NOT CHECKED: Not checked in the engine.
- [ ] A3 Email cleaner: NFKC, trim, inner spaces removed, lowercase; ID cleaner never applied to an email
  - NOT CHECKED: No NFKC email rule or test was found in packages/ or tests/ (search 31 Dec 2026).
- [ ] A4 Duplicates that appear only after cleaning are flagged, never silently dropped
  - NOT CHECKED: Not checked in the engine.
- [-] A5 Hint text on screen: 'The system will read this as ...'
  - not applicable: hint text is screen copy; the engine has no screens
- [ ] A6 Games created before the deploy instant keep their old behaviour
  - NOT CHECKED: Not checked in the engine.
- [ ] A7 Criterion choice: Employee ID or Email ID (one criterion per game)
  - NOT CHECKED: Not checked in the engine.
- [ ] A8 Test addresses only demoN@demo-test.invalid; test games tagged TEST-RUN
  - NOT CHECKED: Not checked in the engine.

## B. Organizer
- [ ] B1 Step 1: date and time, occasion, time zone, how the game starts, who calls the numbers
  - NOT CHECKED: README places the six-step organizer flow in packages/core. CI runs only tests/luckydraw-owner and tests/core-owner, so no step test runs in CI.
- [ ] B2 Step 2: audience, validation, criterion, list upload or paste, optional list check
  - NOT CHECKED: As B1.
- [ ] B3 Step 3: tickets, prizes, win counts and per-game prize rules
  - NOT CHECKED: As B1.
- [ ] B4 Step 4: brand and breaks (logo, breaks, public link)
  - NOT CHECKED: As B1.
- [ ] B5 Step 5: check and publish with warning and read-back; role emails; payment; rehearsals
  - NOT CHECKED: As B1.
- [-] B6 Game dashboard: Game ID, status pills with plain banners, share card, ready check, payment, prizes
  - not applicable: dashboard is a game screen; the engine has no screens
- [-] B7 Links back to previous screens, remembered per browser
  - not applicable: links between screens are game screens; the engine has no screens
- [ ] B8 Games opened in the new console behave (drafts resume, live games keep the old console)
  - NOT CHECKED: Not checked in this repo.

## C. Roles
- [ ] C1 Host: sign-in, same game link, limit, can change like the organizer
  - NOT CHECKED: Roles are in packages/core per README; not tested in this check.
- [ ] C2 Co-host: sign-in, limit set by organizer or Host, invites, admits only own people, no payment
  - NOT CHECKED: Roles are in packages/core per README; not tested in this check.
- [ ] C3 Family Passes: host card, member needs no ID or passcode, approval, 15-minute cutoff
  - NOT CHECKED: Roles are in packages/core per README; not tested in this check.
- [-] C4 Every role screen says who approves whom; role chips
  - not applicable: role screens and chips are game screens; the engine has no screens
- [ ] C5 Authorization: nobody approves themselves; approver cannot act on another game; negative tests
  - NOT CHECKED: Not checked in this repo.

## D. Join and approvals
- [ ] D1 Listed ID or email join: no extra information asked
  - NOT CHECKED: Participation rules are in packages/core per README; not tested in this check.
- [ ] D2 Open join: name, mobile, email, referral ID, cap; a duplicate returns the same ticket
  - NOT CHECKED: As D1.
- [ ] D3 Not on list: approval by role; first decision wins; 30-minute limit; polite decline; re-ask
  - NOT CHECKED: As D1.
- [ ] D4 Consent (version safe, stale page asks to reload), check-in, rehearsal join
  - NOT CHECKED: Consent screens are not in the engine; not checked here.

## E. Before the game (participant)
- [-] E1 Landing, not-listed, waiting, ticket before start, family waiting, rehearsal, reconnect
  - not applicable: participant screens are game screens; the engine has none

## F. During the game
- [ ] F1 Timer cadence, no repeats, same numbers on every device, last numbers, 'X of 90 called'
  - NOT CHECKED: Timer and pause clock are in packages/core per README; not run in CI for this check.
- [-] F2 Crossing numbers, Ticket A/B switch, Retro and Modern look, phone, tablet and laptop
  - not applicable: card and number screens are game screens (packages/ui holds CSS tokens only)
- [ ] F3 Claims: claim, bogey question, checking, correct, wrong, late, simultaneous claims, auto pause and resume
  - NOT CHECKED: Claim rules are in packages/core per README; not run in CI for this check.
- [ ] F4 Super Bumper and Super Ticket; game ends when all prizes are claimed
  - NOT CHECKED: Not checked in this repo.

## G. After the game
- [-] G1 Thank-you page (share), you won, game completed, 30-minute message, completed report email, delete
  - not applicable: after-game pages are game screens; the engine has none

## H. Messages and language
- [ ] H1 Plain English; 'the system' not 'we'; 'close group' never 'private'; guide entry for every refusal; no raw error codes
  - NOT CHECKED: packages/wording holds the plain-words messages and wording guard lists; the guard is not run in CI.

## I. Look and feel
- [-] I1 Same look as the approved mock; brand header and footer; version and release date/time (IST) on every page
  - not applicable: the engine renders no pages; look and version stamp are checked in each game repo
- [-] I2 Side-by-side comparison against the mock for every screen; gap report
  - not applicable: the engine renders no pages; look and version stamp are checked in each game repo

## J. Payment and data
- [ ] J1 Payee and payment rules; TEST games take no live payment; pay-later link works
  - NOT CHECKED: Payment scope not checked in this repo.
- [ ] J2 Personal data erased within 24 h; game log kept 365 days; consent, privacy, terms and DPA pages truthful
  - NOT CHECKED: README states 24 h retention (code 20 h); the retention code is not run in CI here.

## K. Tests (every release)
- [~] K1 Unit, logic, wire and smoke tests
  - evidence (partly): CI test job succeeded on the head 5d0add3 (run 52166569621), but it runs only ./tests/luckydraw-owner and ./tests/core-owner (KEPT_TESTS in test.yml). The luck, snakes and tictactoe folders are not run in CI.
- [~] K2 Regression of all earlier features
  - evidence (partly): Same two folders on 5d0add3. Regression of the other games is not run in CI.
- [ ] K3 Streamed scenario matrix of at least 1,000,000 distinct scenarios
  - NOT CHECKED: No scenario matrix was found or run in this repo.
- [ ] K4 One deliberate break per new rule (red, then green)
  - NOT CHECKED: Not checked in this repo.
- [ ] K5 Full suites on the cloud (results branch read)
  - NOT CHECKED: No cloud suite run is recorded for this head.
- [ ] K6 Typecheck: 0 errors
  - NOT CHECKED: test.yml has no typecheck step (steps: install, bun test). Not run here.
- [-] K7 One-browser check at 360, 768 and 1280 px, light and dark
  - not applicable: no browser pages in the engine; docs/reactions-demo.html is a documentation demo, not a product page
- [ ] K8 Skeptic audit with no open confirmed problem
  - NOT CHECKED: Skeptic audit not run in this check.
- [-] K9 Live-game gate: 0 live games and no campaign window
  - not applicable: no live game runs from this repo
- [ ] K10 Deploy with rollback id noted
  - NOT CHECKED: A library: VERSION is 0.9.11; no deploy or rollback id is recorded.
- [-] K11 Live smoke test on the real site
  - not applicable: the engine has no live site
- [ ] K12 version.json equals the deployed commit
  - NOT CHECKED: VERSION 0.9.11 exists; no commit stamp was checked.
- [ ] K13 Register row and checklist updated
  - NOT CHECKED: Register rows were not checked from this repo.

## L. Master console
- [-] L1 Same look as the games; games bar; per-game rows from the game configuration
  - not applicable: master console rows belong to corporate-console
- [-] L2 Sign-in: code valid 30 minutes; stays signed in until sign-out; case-insensitive email
  - not applicable: master console rows belong to corporate-console
- [-] L3 'Data deletion' claim true per game, or softened; Lucky Draw 'coming soon' until built
  - not applicable: master console rows belong to corporate-console
- [-] L4 Billing per game; bridge to games only after keys are set (owner step)
  - not applicable: master console rows belong to corporate-console

## M. Campaign (Tambola, then each game)
- [-] M1 Layer A: 1,000 games x 10 players
  - not applicable: campaign runs belong to the game repos
- [-] M2 Layer B: 100 use cases in local Chromium
  - not applicable: campaign runs belong to the game repos
- [-] M3 Layer C: 25 cases on the real site, then cleanup of TEST-RUN games
  - not applicable: campaign runs belong to the game repos

## N. Lucky Draw
- [~] N1 Lucky Draw: own site, rules, lifecycle, payment, roles, claims, prizes, console row, and all of A-K
  - evidence (partly): packages/luckydraw exists and tests/luckydraw-owner ran in CI on 5d0add3. Lucky Draw's own site and rows are in corporate-luckydraw and were not checked here.

