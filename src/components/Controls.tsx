import React from 'react'

const Controls = ({ onAnswer, onSkip }:{ onAnswer:()=>void, onSkip:()=>void }) => (
  <div style={{display:'flex',gap:8}}>
    <button onClick={onAnswer} style={{padding:'8px 12px'}}>Answer</button>
    <button onClick={onSkip} style={{padding:'8px 12px'}}>Skip</button>
  </div>
)

export default Controls
