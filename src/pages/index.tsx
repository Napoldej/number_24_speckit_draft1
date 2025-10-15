import React, { useEffect, useState } from 'react'
import NumbersDisplay from '../components/NumbersDisplay'
import EquationInput from '../components/EquationInput'
import ResultBanner from '../components/ResultBanner'
import Controls from '../components/Controls'
import SessionInfo from '../components/SessionInfo'
import { generateRound } from '../lib/rounds'
import { validateExpression } from '../lib/validator'
import { evaluate } from '../lib/evaluator'

const HomePage = () => {
  const [numbers, setNumbers] = useState<number[]>([])
  const [input, setInput] = useState('')
  const [resultMsg, setResultMsg] = useState<string | null>(null)
  const [roundsPlayed, setRoundsPlayed] = useState(0)
  const [solvedCount, setSolvedCount] = useState(0)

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
      setSolvedCount(s=>s+1)
    } else {
      setResultMsg('Incorrect')
    }
  }

  const handleSkip = () => {
    setNumbers(generateRound())
    setInput('')
    setResultMsg(null)
    setRoundsPlayed(r=>r+1)
  }

  return (
    <main className="app-container">
      <div className="card">
        <div className="header">
          <div>
            <div className="title">24 Game</div>
            <div className="subtitle">Use arithmetic to make 24 from four numbers</div>
          </div>
          <SessionInfo roundsPlayed={roundsPlayed} solved={solvedCount} />
        </div>
            <p style={{color:'var(--muted)',marginTop:14,marginBottom:6}}>Combine the four numbers with + - * / and parentheses to reach 24. Try different orders and groupings.</p>

            <NumbersDisplay numbers={numbers} />

            <EquationInput value={input} onChange={setInput} onAnswer={handleAnswer} onSkip={handleSkip} />

            <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',gap:16,marginTop:8}}>
              <Controls onAnswer={handleAnswer} onSkip={handleSkip} />
              <div style={{flex:1}} />
            </div>

            {resultMsg && <ResultBanner message={resultMsg} />}
      </div>
    </main>
  )
}

export default HomePage
