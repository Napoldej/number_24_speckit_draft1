import React from 'react'

const EquationInput = ({ value, onChange, onAnswer, onSkip }:{ value:string, onChange:(v:string)=>void, onAnswer:()=>void, onSkip:()=>void }) => {
  const normalize = (s:string) => s.replace(/\u00D7|\u2715|\u2716|×|✕|✖|·|•|\u22C5/g, '*').replace(/\u00F7|÷|∕|\//g, '/')

  return (
    <div style={{marginBottom:12}}>
      <input
        aria-label="Equation input"
        className="input"
        value={value}
        onChange={(e)=>{
          const normalized = normalize(e.target.value)
          onChange(normalized)
        }}
        onKeyDown={(e)=>{ if(e.key==='Enter') onAnswer() }}
        placeholder="e.g. (3+3)*4 — use + - * / and parentheses"
      />
    </div>
  )
}

export default EquationInput
