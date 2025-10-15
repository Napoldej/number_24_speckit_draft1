# Implementation Tasks: 24 Game — Next.js static site

Feature: 24 Game — Next.js static export  
Spec: `./spec.md`  
Plan: `./plan.md`  

Total tasks: TBA (see list)

## Phase 1 — Setup (project initialization)

- [ ] T001 Initialize Next.js project and boilerplate at `./app/` (root-level)
- [ ] T002 Create `package.json` with scripts: `dev`, `build` (next build && next export -o out), `preview` and `lint` at `./package.json`
- [ ] T003 Add project-level README with quickstart pointing to `./quickstart.md` at `./README.md`
- [ ] T004 Create `.gitignore` and ensure `out/` and `node_modules/` are ignored at `./.gitignore`
 - [x] T001 Initialize Next.js project and boilerplate at `./app/` (root-level)
 - [x] T002 Create `package.json` with scripts: `dev`, `build` (next build && next export -o out), `preview` and `lint` at `./package.json`
 - [x] T003 Add project-level README with quickstart pointing to `./quickstart.md` at `./README.md`
 - [x] T004 Create `.gitignore` and ensure `out/` and `node_modules/` are ignored at `./.gitignore`

## Phase 2 — Foundational (blocking prerequisites)

- [ ] T005 Create `src/components/NumbersDisplay.tsx` to render four numbers and expose a prop for numbers at `./src/components/NumbersDisplay.tsx`  
- [ ] T006 Create `src/components/EquationInput.tsx` with input box and basic validation hooks at `./src/components/EquationInput.tsx`  
- [ ] T007 Create a safe evaluator module `src/lib/evaluator.ts` implementing a shunting-yard parser and evaluator at `./src/lib/evaluator.ts`  
- [ ] T008 Add unit tests for `evaluator.ts` with example expressions at `./tests/evaluator.test.ts`  
- [ ] T009 Create `src/pages/index.tsx` as the single-page UI that composes NumbersDisplay and EquationInput at `./src/pages/index.tsx`  
- [ ] T010 Add CSS/Responsive layout file `src/styles/globals.css` and ensure page is responsive at `./src/styles/globals.css`  
- [ ] T011 Add TypeScript config `tsconfig.json` if using TypeScript at `./tsconfig.json`  
 - [x] T005 Create `src/components/NumbersDisplay.tsx` to render four numbers and expose a prop for numbers at `./src/components/NumbersDisplay.tsx`  
 - [x] T006 Create `src/components/EquationInput.tsx` with input box and basic validation hooks at `./src/components/EquationInput.tsx`  
 - [x] T007 Create a safe evaluator module `src/lib/evaluator.ts` implementing a shunting-yard parser and evaluator at `./src/lib/evaluator.ts`  
 - [x] T008 Add unit tests for `evaluator.ts` with example expressions at `./tests/evaluator.test.ts`  
 - [x] T009 Create `src/pages/index.tsx` as the single-page UI that composes NumbersDisplay and EquationInput at `./src/pages/index.tsx`  
 - [x] T010 Add CSS/Responsive layout file `src/styles/globals.css` and ensure page is responsive at `./src/styles/globals.css`  
 - [x] T011 Add TypeScript config `tsconfig.json` if using TypeScript at `./tsconfig.json`  

## Phase 3 — User Story 1 (P1) Play a round

- [ ] T012 [US1] Implement random round generator `src/lib/rounds.ts` producing four integers 1..13 at `./src/lib/rounds.ts`  
- [ ] T013 [US1] Hook up NumbersDisplay to use `rounds.ts` and show numbers on page load at `./src/pages/index.tsx`  
- [ ] T014 [US1] Implement submission flow: collect expression, validate tokens against current round, call `evaluator.ts`, and show Correct/Incorrect at `./src/pages/index.tsx`  
- [ ] T015 [US1] Implement validation logic `src/lib/validator.ts` to ensure expression uses allowed characters and numbers at `./src/lib/validator.ts`  
- [ ] T016 [US1] Add client-side feedback UI component `src/components/ResultBanner.tsx` to show messages at `./src/components/ResultBanner.tsx`  
- [ ] T017 [US1] Create integration test that loads page, enters a known-correct expression, presses Answer, and expects "Correct" at `./tests/integration/us1.correct.spec.ts`
 - [x] T012 [US1] Implement random round generator `src/lib/rounds.ts` producing four integers 1..13 at `./src/lib/rounds.ts`  
 - [x] T013 [US1] Hook up NumbersDisplay to use `rounds.ts` and show numbers on page load at `./src/pages/index.tsx`  
 - [x] T014 [US1] Implement submission flow: collect expression, validate tokens against current round, call `evaluator.ts`, and show Correct/Incorrect at `./src/pages/index.tsx`  
 - [x] T015 [US1] Implement validation logic `src/lib/validator.ts` to ensure expression uses allowed characters and numbers at `./src/lib/validator.ts`  
 - [x] T016 [US1] Add client-side feedback UI component `src/components/ResultBanner.tsx` to show messages at `./src/components/ResultBanner.tsx`  
 - [x] T017 [US1] Create integration test that loads page, enters a known-correct expression, presses Answer, and expects "Correct" at `./tests/integration/us1.correct.spec.ts`

## Phase 4 — User Story 2 (P2) Skip and continue

- [ ] T018 [US2] Add Skip button to `src/components/Controls.tsx` and wire to generate new round at `./src/components/Controls.tsx`  
- [ ] T019 [US2] Ensure Skip clears input and messages (update `src/pages/index.tsx` to handle) at `./src/pages/index.tsx`  
- [ ] T020 [US2] Add unit/integration test for Skip action verifying new numbers and cleared input at `./tests/integration/us2.skip.spec.ts`

## Phase 5 — User Story 3 (P3) Lightweight replay/session

- [ ] T021 [US3] Ensure app state persists while tab open (use React state) and does not reset between rounds unless refreshed at `./src/pages/index.tsx`  
- [ ] T022 [US3] Add UI polish: round counter and optional solved indicator at `./src/components/SessionInfo.tsx`  
- [ ] T023 [US3] Add smoke test to play 100 consecutive rounds (scripted) and assert no memory errors at `./tests/smoke/rounds100.spec.ts`
 - [x] T021 [US3] Ensure app state persists while tab open (use React state) and does not reset between rounds unless refreshed at `./src/pages/index.tsx`  
 - [x] T022 [US3] Add UI polish: round counter and optional solved indicator at `./src/components/SessionInfo.tsx`  
 - [ ] T023 [US3] Add smoke test to play 100 consecutive rounds (scripted) and assert no memory errors at `./tests/smoke/rounds100.spec.ts`

## Final Phase — Polish & Cross-cutting

- [ ] T024 Lint codebase and fix lint issues (run `npm run lint`) at project root `./`  
- [ ] T025 Add deployment config and `_redirects` for Netlify at `./out/_redirects` (or host-specific config)  
- [ ] T026 Add preview script and CI job stub to build and export to `out/` at `.github/workflows/ci.yml`  
- [ ] T027 Update `spec.md` with any changes and mark feature ready for planning at `./spec.md`

## Dependencies & Execution Order

1. Phase 1 tasks T001..T004 must run first to initialize project.
2. Foundational tasks T005..T011 must complete before story tasks.
3. User Story phases (T012..T017), (T018..T020), (T021..T023) run in priority order; each story's tasks are independent once foundational tasks complete.

## Parallel execution examples

- While T001..T004 run initially, developer A can implement `evaluator.ts` (T007) while developer B creates UI components (T005, T006) in parallel.  
- Story-specific tests (T017, T020) can be written in parallel with implementation tasks for their story.

## Implementation strategy

- MVP: Deliver User Story 1 (T012..T017) first — playable round with Answer validation and correct feedback.  
- Iteration: Add Skip (US2) then session polish (US3).  
- Tests: Start with unit tests for evaluator and validator, then add integration tests for UI flows.

## Summary

- Total tasks listed: 27
- Tasks per story: US1:6, US2:3, US3:3, Setup/Foundation/Polish:15
- Parallel opportunities: evaluator, UI components, tests can be developed in parallel once project scaffolded.
