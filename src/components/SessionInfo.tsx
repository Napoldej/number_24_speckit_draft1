import React from 'react'

const SessionInfo = ({ roundsPlayed=0, solved=0 }:{ roundsPlayed?:number, solved?:number }) => (
  <div className="session" aria-hidden={false}>
    <div className="meta-pill">Rounds: {roundsPlayed}</div>
    <div className="meta-pill">Solved: {solved}</div>
  </div>
)

export default SessionInfo
