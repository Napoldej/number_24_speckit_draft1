import React from 'react'

const Controls = ({ onAnswer, onSkip, disabled=false }:{ onAnswer:()=>void, onSkip:()=>void, disabled?:boolean }) => (
  <div className="controls" role="group" aria-label="Game controls">
    <button className="btn primary" onClick={onAnswer} aria-label="Submit answer" disabled={disabled}><span>Answer</span></button>
    <button className="btn" onClick={onSkip} aria-label="Skip round" disabled={disabled}><span>Skip</span></button>
  </div>
)

export default Controls
