# Data Model (client-side)

## Entities

- Round
  - numbers: array[4] of integer (1..13)
  - timestamp: ISO string (client-side)
  - solved: boolean (optional UI state)

- Submission
  - expression: string
  - tokens: array (parser output)
  - result: number
  - valid: boolean
  - message: string (validation or feedback)

## Validation rules

- numbers length must equal 4 and each value in 1..13
- expression must only contain digits, whitespace, allowed operators (+ - * /), and parentheses
- expression must reference numbers from the current round (each at most once)
