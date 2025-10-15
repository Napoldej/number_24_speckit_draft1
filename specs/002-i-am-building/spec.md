# Feature Specification: 24 Game — Single-page static game

**Feature Branch**: `002-i-am-building`  
**Created**: 2025-10-15  
**Status**: Draft  
**Input**: User description: "I am building a modern 24 Game that displays four random numbers and allows the player to use any arithmetic operators to combine them to reach 24. The game will be on a single page with an input box to enter the equation, an Answer button to submit and check the solution, and a Skip button to generate a new set of numbers. Players can continue playing repeatedly, and no external data feed is required."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Play a round (Priority: P1)

As a casual player, I want to be presented with four random numbers so I can enter an arithmetic expression that uses those numbers to make 24 and submit it to check if I'm correct.

**Why this priority**: This is the core game loop and delivers the primary user value — playing a round of the 24 Game.

**Independent Test**: Load the single page, observe four numbers, enter a valid expression using those numbers, press Answer, and observe a clear correct/incorrect response.

**Acceptance Scenarios**:

1. **Given** the game page is loaded, **When** the page initializes, **Then** four integers between 1 and 13 (inclusive) are displayed as the current round's numbers.
2. **Given** the player sees the four numbers, **When** they enter an arithmetic expression using those numbers and press Answer, **Then** the app validates the expression uses each chosen number at most once (or according to allowed usage — see Assumptions), evaluates it numerically, and returns "Correct" if the result equals 24 (within a small numerical tolerance for floating point), otherwise returns "Incorrect" with feedback.
3. **Given** the player submits an invalid expression (syntax error, uses numbers not present, or uses invalid characters), **When** they press Answer, **Then** the app displays an appropriate validation error message and does not count it as correct.

---

### User Story 2 - Skip and continue (Priority: P2)

As a player, I want to skip the current round and get a new set of numbers so I can continue playing without reloading.

**Why this priority**: Enables continuous play and discovery of new puzzles.

**Independent Test**: With the page loaded and a round visible, press Skip and verify four new numbers appear and the input is cleared.

**Acceptance Scenarios**:

1. **Given** a round is active, **When** the player presses Skip, **Then** the app replaces the current numbers with a new set of four random numbers and clears any entered expression and messages.

---

### User Story 3 - Lightweight replay/session (Priority: P3)

As a player, I want to be able to play repeatedly in a session without losing state until I refresh or close the tab, so I can continue multiple rounds.

**Why this priority**: Basic session behavior improves user experience without requiring persistence.

**Independent Test**: Play several rounds using Answer and Skip; confirm the UI continues to operate and state updates correctly until page refresh.

**Acceptance Scenarios**:

1. **Given** the player completes or skips a round, **When** they continue interacting, **Then** the game remains responsive and shows new rounds until the page is refreshed.

---

### Edge Cases

- What happens if the randomly generated set has no solution? (See Assumptions: generation may allow unsolvable sets; Skip covers this.)
- Player attempts to reuse a number more times than allowed or uses numbers not in the set — must be validated and rejected.
- Floating point rounding when evaluating expressions that mathematically equal 24 but produce 23.999999 or 24.000001 — allow small epsilon tolerance.
- Malicious input: input containing disallowed characters or code (must be sanitized and evaluated safely without executing arbitrary code).

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The system MUST display four random integers (1–13 inclusive) when the page loads and when the player requests a new round.
- **FR-002**: The system MUST provide a single-page UI containing: the four numbers, an input box for the player's expression, an "Answer" button to submit, and a "Skip" button to generate a new round.
- **FR-003**: The system MUST validate submitted expressions to ensure they use only numbers from the current set (each number may be used at most once) and only permitted arithmetic operators and parentheses.
- **FR-004**: The system MUST safely evaluate validated expressions and determine whether the numerical result equals 24 (within a small tolerance). The system MUST return a clear Correct/Incorrect response.
- **FR-005**: The system MUST handle invalid or unsafe input by showing an explanatory error message without exposing internal errors or executing arbitrary code.
- **FR-006**: The system MUST clear the input and messages when a new round is generated via Skip.
- **FR-007**: The system MUST operate without any external data feed; all game logic and random number generation occur client-side.

### Key Entities *(include if feature involves data)*

- **Round**: Represents one set of four integers presented to the player. Attributes: numbers[4], timestamp (client-side), solved (boolean optional for UI).
- **Submission**: Represents a player's attempt. Attributes: expression (string), parsed tokens, evaluation result (number), validity flag, feedback message.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: On page load, 100% of sessions display four integers between 1 and 13 without error.
- **SC-002**: For valid expressions that mathematically evaluate to 24, the system returns "Correct" in 100% of test cases within a tolerance of ±0.001.
- **SC-003**: For invalid expressions (syntax or using numbers not in the set), the system returns a validation error in 100% of automated tests.
- **SC-004**: The Skip action replaces the current round and clears input/messages in 100% of interactions.
- **SC-005**: The UI remains responsive for at least 100 consecutive rounds in a single session without memory leaks or errors (smoke test).

## Assumptions

- Random numbers: integers between 1 and 13 inclusive (standard 24 Game card values).  
- Number usage: each of the four numbers may be used at most once per expression. (If you prefer allowing reuse, specify.)  
- Operators allowed: +, -, *, /, and parentheses. Implicit multiplication is NOT assumed.  
- Expression evaluation: do not use eval on raw user input; implement a safe parser or evaluator that only permits the allowed grammar.  
- Solvability: some randomly generated sets may be unsolvable; players can use Skip when this occurs.

## Security & Safety Notes

- Input must be sanitized and evaluated by a safe expression parser to avoid arbitrary code execution.  
- Do not send user-entered expressions to external services for evaluation.

## Implementation constraints (non-normative)

- Single-page, client-side implementation is preferred. No backend required.  
- Keep bundle size small and avoid heavy dependencies for the expression evaluator unless justified.

## Traceability

- FR-001 → User Story 1
- FR-002 → User Story 1
- FR-003 → User Story 1
- FR-004 → User Story 1
- FR-005 → Edge Cases / Security

## Notes

- If you want session persistence (e.g., score, history), that is out of scope for this minimal feature and can be added later.

SUCCESS: spec ready for planning
