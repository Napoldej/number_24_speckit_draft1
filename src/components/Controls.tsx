import React from 'react'

const Controls = ({ onAnswer, onSkip }:{ onAnswer:()=>void, onSkip:()=>void }) => (
  <div className="controls" role="group" aria-label="Game controls">
    <button className="btn primary" onClick={onAnswer} aria-label="Submit answer"><span>Answer</span></button>
    <button className="btn" onClick={onSkip} aria-label="Skip round"><span>Skip</span></button>
  </div>
)

export default Controls
