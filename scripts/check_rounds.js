const ops = ['+', '-', '*', '/']

function permutations(arr) {
  if (arr.length === 0) return [[]]
  const res = []
  for (let i = 0; i < arr.length; i++) {
    const rest = [...arr.slice(0, i), ...arr.slice(i + 1)]
    for (const p of permutations(rest)) res.push([arr[i], ...p])
  }
  return res
}

function evalTokens(tokens) {
  // Shunting-yard from the app's evaluator simplified for numbers and ops
  const prec = { '+': 1, '-': 1, '*': 2, '/': 2 }
  const opsStack = []
  const vals = []
  const applyOp = () => {
    const op = opsStack.pop()
    const b = vals.pop()
    const a = vals.pop()
    if (op === '+') vals.push(a + b)
    else if (op === '-') vals.push(a - b)
    else if (op === '*') vals.push(a * b)
    else if (op === '/') vals.push(a / b)
  }

  for (const t of tokens) {
    if (!isNaN(Number(t))) { vals.push(Number(t)); continue }
    if (t === '(') { opsStack.push(t); continue }
    if (t === ')') {
      while (opsStack.length && opsStack[opsStack.length-1] !== '(') applyOp()
      opsStack.pop(); continue
    }
    while (opsStack.length && opsStack[opsStack.length-1] !== '(' && prec[opsStack[opsStack.length-1]] >= prec[t]) applyOp()
    opsStack.push(t)
  }
  while (opsStack.length) applyOp()
  return vals[0]
}

function tryAllExpressions(nums){
  const perms = permutations(nums)
  for (const p of perms){
    for (const o1 of ops) for (const o2 of ops) for (const o3 of ops){
      const e1 = `(( ${p[0]} ${o1} ${p[1]} ) ${o2} ${p[2]} ) ${o3} ${p[3]}`
      const e2 = `( ${p[0]} ${o1} ( ${p[1]} ${o2} ${p[2]} ) ) ${o3} ${p[3]}`
      const e3 = `( ${p[0]} ${o1} ${p[1]} ) ${o2} ( ${p[2]} ${o3} ${p[3]} )`
      const e4 = `${p[0]} ${o1} ( ( ${p[1]} ${o2} ${p[2]} ) ${o3} ${p[3]} )`
      const e5 = `${p[0]} ${o1} ( ${p[1]} ${o2} ( ${p[2]} ${o3} ${p[3]} ) )`
      const candidates = [e1,e2,e3,e4,e5]
      for (const expr of candidates){
        try{
          const tokens = expr.split(/\s+/).filter(Boolean)
          const val = evalTokens(tokens)
          if (Math.abs(val - 24) < 0.001) return true
        }catch(e){}
      }
    }}
  return false
}

function generateRound(){
  while(true){
    const nums = Array.from({length:4}, ()=>Math.floor(Math.random()*13)+1)
    if (tryAllExpressions(nums)) return nums
  }
}

// Run quick test
for (let i=0;i<10;i++){
  const r = generateRound()
  console.log(i+1, r, 'solvable=', tryAllExpressions(r))
}

// Example check
console.log('Example [2,3,7,11] solvable?', tryAllExpressions([2,3,7,11]))
