import React, { useEffect, useState } from 'react'
import NumbersDisplay from '../components/NumbersDisplay'
import EquationInput from '../components/EquationInput'
import ResultBanner from '../components/ResultBanner'
import { generateRound } from '../lib/rounds'
import { validateExpression } from '../lib/validator'
import { evaluate } from '../lib/evaluator'

const HomePage = () => {
  const [numbers, setNumbers] = useState<number[]>([])
  const [input, setInput] = useState('')
  const [resultMsg, setResultMsg] = useState<string | null>(null)

  useEffect(() => {
    setNumbers(generateRound())
  }, [])

  const handleAnswer = () => {
    const validation = validateExpression(input, numbers)
    if (!validation.valid) {
      setResultMsg(validation.message)
      return
    }
    const value = evaluate(validation.tokens)
    if (Math.abs(value - 24) < 0.001) {
      setResultMsg('Correct')
    } else {
      setResultMsg('Incorrect')
    }
  }

  const handleSkip = () => {
    setNumbers(generateRound())
    setInput('')
    setResultMsg(null)
  }

  return (
    <main style={{padding:20,fontFamily:'sans-serif'}}>
      <h1>24 Game</h1>
      <NumbersDisplay numbers={numbers} />
      <EquationInput value={input} onChange={setInput} onAnswer={handleAnswer} onSkip={handleSkip} />
      {resultMsg && <ResultBanner message={resultMsg} />}
    </main>
  )
}

export default HomePage
