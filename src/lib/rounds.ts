export function generateRound(): number[] {
  const nums: number[] = []
  for (let i=0;i<4;i++) nums.push(Math.floor(Math.random()*13)+1)
  return nums
}
