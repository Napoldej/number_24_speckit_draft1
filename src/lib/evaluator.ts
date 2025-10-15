// Minimal evaluator: transforms token list (numbers and operators) into a numeric result
// Tokens will be numbers and operator strings. We implement a simple shunting-yard result evaluator

export function evaluate(tokens: Array<number|string>): number {
  // Convert infix tokens (assumed valid) to RPN using shunting-yard, then evaluate
  const output: Array<number|string> = []
  const ops: string[] = []

  const precedence = (op: string) => ({'+':1,'-':1,'*':2,'/':2}[op] || 0)

  for (const t of tokens) {
    if (typeof t === 'number') output.push(t)
    else if (typeof t === 'string') {
      if (t === '(') ops.push(t)
      else if (t === ')') {
        while (ops.length && ops[ops.length-1] !== '(') output.push(ops.pop()!)
        ops.pop()
      } else {
        while (ops.length && precedence(ops[ops.length-1]) >= precedence(t)) output.push(ops.pop()!)
        ops.push(t)
      }
    }
  }
  while (ops.length) output.push(ops.pop()!)

  const stack: number[] = []
  for (const t of output) {
    if (typeof t === 'number') stack.push(t)
    else {
      const b = stack.pop()!
      const a = stack.pop()!
      let r = 0
      if (t === '+') r = a + b
      else if (t === '-') r = a - b
      else if (t === '*') r = a * b
      else if (t === '/') r = a / b
      stack.push(r)
    }
  }
  return stack[0] ?? NaN
}
