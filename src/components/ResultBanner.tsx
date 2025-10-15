import React from 'react'

const ResultBanner = ({ message }:{ message: string }) => (
  <div role="status" aria-live="polite" className={`result ${message==='Correct' ? 'success' : 'error'}`}>
    <span style={{marginRight:10}}>{message==='Correct' ? '✅' : '⚠️'}</span>
    <span>{message}</span>
  </div>
)

export default ResultBanner
