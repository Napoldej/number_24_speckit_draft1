import React from 'react'

const NumbersDisplay = ({ numbers = [] }: { numbers?: number[] }) => {
  return (
    <div style={{display:'flex',gap:12,marginBottom:12}}>
      {numbers.map((n,i)=> (
        <div key={i} style={{padding:12,background:'#eee',borderRadius:6,minWidth:48,textAlign:'center'}}>{n}</div>
      ))}
    </div>
  )
}

export default NumbersDisplay
