import { evaluate } from './evaluator'

function permutations<T>(arr: T[]): T[][] {
  if (arr.length === 0) return [[]]
  const res: T[][] = []
  for (let i = 0; i < arr.length; i++) {
    const rest = [...arr.slice(0, i), ...arr.slice(i + 1)]
    for (const p of permutations(rest)) res.push([arr[i], ...p])
  }
  return res
}

const ops = ['+', '-', '*', '/']

function tryAllExpressions(nums: number[]): boolean {
  // nums assumed length 4
  // parenthesis patterns (binary tree shapes):
  // ((a b) c) d  -> ((a op b) op c) op d
  // (a (b c)) d  -> (a op (b op c)) op d
  // (a b) (c d)  -> (a op b) op (c op d)
  // a ((b c) d)  -> a op ((b op c) op d)
  // a (b (c d))  -> a op (b op (c op d))
  const perms = permutations(nums)
  for (const p of perms) {
    for (const o1 of ops) for (const o2 of ops) for (const o3 of ops) {
      const e1 = `(( ${p[0]} ${o1} ${p[1]} ) ${o2} ${p[2]} ) ${o3} ${p[3]}`
      const e2 = `( ${p[0]} ${o1} ( ${p[1]} ${o2} ${p[2]} ) ) ${o3} ${p[3]}`
      const e3 = `( ${p[0]} ${o1} ${p[1]} ) ${o2} ( ${p[2]} ${o3} ${p[3]} )`
      const e4 = `${p[0]} ${o1} ( ( ${p[1]} ${o2} ${p[2]} ) ${o3} ${p[3]} )`
      const e5 = `${p[0]} ${o1} ( ${p[1]} ${o2} ( ${p[2]} ${o3} ${p[3]} ) )`
      const candidates = [e1, e2, e3, e4, e5]
      for (const expr of candidates) {
        try {
          // evaluate by tokenizing simple expression: split by spaces
          const tokens = expr.split(/\s+/).filter(Boolean)
          const val = evaluate(tokens)
          if (Math.abs(val - 24) < 0.001) return true
        } catch (e) {
          // ignore evaluation errors (division by zero etc.)
        }
      }
    }
  }
  return false
}

export function canMake24(nums: number[]): boolean {
  if (!nums || nums.length !== 4) return false
  return tryAllExpressions(nums)
}

function arraysEqual(a: number[], b: number[]) {
  if (!a || !b) return false
  if (a.length !== b.length) return false
  const sa = [...a].sort((x,y)=>x-y)
  const sb = [...b].sort((x,y)=>x-y)
  for (let i=0;i<sa.length;i++) if (sa[i] !== sb[i]) return false
  return true
}

// Preset pool of 30 solvable rounds (generated)
const PRESET_ROUNDS: number[][] = [
  [1,3,8,11],[4,5,8,10],[4,7,8,10],[1,3,12,13],[6,8,9,11],[1,3,3,11],[2,3,5,12],[1,1,3,10],[2,5,7,10],[6,9,9,12],[2,4,5,8],[3,6,9,11],[2,3,7,11],[2,4,6,7],[3,3,5,5],[2,7,8,13],[2,8,10,11],[2,4,6,9],[4,4,5,12],[1,5,6,10],[3,6,8,9],[3,5,7,13],[2,5,8,13],[4,4,7,8],[1,7,9,13],[1,10,12,13],[6,7,11,12],[3,3,4,11],[3,5,6,9],[3,4,6,9]
]

export function generateRound(prev?: number[]): number[] {
  // try picking from preset pool first
  if (PRESET_ROUNDS.length > 0) {
    const candidates = PRESET_ROUNDS.filter(r => !arraysEqual(r, prev || []))
    if (candidates.length > 0) return candidates[Math.floor(Math.random() * candidates.length)]
  }

  const maxAttempts = 1000
  for (let i = 0; i < maxAttempts; i++) {
    const nums: number[] = []
    for (let k = 0; k < 4; k++) nums.push(Math.floor(Math.random() * 13) + 1)
    if (prev && arraysEqual(nums, prev)) continue
    if (canMake24(nums)) return nums
  }
  // as fallback, return a guaranteed solvable known set different from prev when possible
  const fallback = [3, 3, 8, 1]
  if (prev && arraysEqual(fallback, prev)) return [1,3,8,3]
  return fallback
}
