import React from 'react'
import A from './components/A.jsx'
import B from './components/B.jsx'
import C from './components/C.jsx'

export default function App() {
  return (
    <div className='flex justify-around mt-16'>
      <A/>
      <B/>
      <C/>
    </div>
  )
}

