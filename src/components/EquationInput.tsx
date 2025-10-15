import React from 'react'

const EquationInput = ({ value, onChange, onAnswer, onSkip }:{ value:string, onChange:(v:string)=>void, onAnswer:()=>void, onSkip:()=>void }) => {
  return (
    <div style={{display:'flex',gap:8,alignItems:'center',marginBottom:12}}>
        <input value={value} onChange={(e)=>{
          const normalized = e.target.value.replace(/\u00D7|\u2715|\u2716/g, '*').replace(/\u00F7/g, '/')
          onChange(normalized)
        }} style={{flex:1,padding:8}} placeholder="Enter expression using the four numbers" />
      <button onClick={onAnswer} style={{padding:'8px 12px'}}>Answer</button>
      <button onClick={onSkip} style={{padding:'8px 12px'}}>Skip</button>
    </div>
  )
}

export default EquationInput
