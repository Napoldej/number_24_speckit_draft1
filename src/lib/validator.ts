// Very small validator: checks allowed chars and ensures numbers used are from the round

export function tokenize(expr: string): Array<number|string> {
  const tokens: Array<number|string> = []
  const re = /\d+|[+\-*/()]|\s+/g
  let m: RegExpExecArray | null
  while ((m = re.exec(expr)) !== null) {
    const s = m[0].trim()
    if (!s) continue
    if (/^\d+$/.test(s)) tokens.push(Number(s))
    else tokens.push(s)
  }
  return tokens
}

export function validateExpression(expr: string, roundNumbers: number[]) {
  try {
      // Trim and normalize common unicode operators to ASCII equivalents so tokenizer recognizes them
      const normalized = expr.trim()
        .replace(/\u00D7|\u2715|\u2716|\u00B7|\u22C5/g, '*') // ×, ✕, ✖, ·, ⋅ -> *
        .replace(/\u00F7|\u2215/g, '/') // ÷ and division slash
        .replace(/×/g, '*')
    const tokens = tokenize(normalized)
    // Check tokens only contain allowed operators/parentheses/numbers
    for (const t of tokens) {
      if (typeof t === 'string' && !/^[+\-*/()]$/.test(t)) {
        return { valid: false, message: 'Invalid character in expression' }
      }
    }
    // Collect used numbers from tokens
    const usedNums: number[] = tokens.filter(t => typeof t === 'number') as number[]
    const roundCopy = [...roundNumbers]
    for (const n of usedNums) {
      const idx = roundCopy.indexOf(n)
      if (idx === -1) return { valid: false, message: 'Expression uses numbers not in the round' }
      roundCopy.splice(idx,1)
    }
    return { valid: true, tokens }
  } catch (e) {
    return { valid: false, message: 'Invalid expression' }
  }
}
