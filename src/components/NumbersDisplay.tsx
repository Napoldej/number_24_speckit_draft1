import React from 'react'

const NumbersDisplay = ({ numbers = [] }: { numbers?: number[] }) => {
  return (
    <ul className="numbers" aria-label="Round numbers">
      {numbers.map((n,i)=> (
        <li key={i} className="badge" aria-hidden="true">{n}</li>
      ))}
    </ul>
  )
}

export default NumbersDisplay
