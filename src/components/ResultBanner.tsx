import React from 'react'

const ResultBanner = ({ message }:{ message: string }) => (
  <div style={{marginTop:12,padding:10,background:'#def',borderRadius:6}}>{message}</div>
)

export default ResultBanner
