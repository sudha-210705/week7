import React from 'react'
import { useContext } from 'react'
import { CounterContext } from '../contexts/CounterContext'
import { useTest } from '../Store/ZustStore'

export default function B() {

  const x = useTest((state) => state.x)
  const incrementx = useTest((state) => state.incrementx)

  console.log("Zustand State:", useTest.getState())

  let { counter1, counter2, changeCounter1, changeCounter2 } = useContext(CounterContext)

  console.log("component B rendering")

  return (
    <div className='text-center shadow-2xl p-10'>
      <p className='text-3xl'>Component B</p>

      <p className='text-2xl mt-4'>X from Zustand: {x}</p>

      <p className='text-2xl mt-4'>Counter1: {counter1}</p>
      <p className='text-2xl mt-4'>Counter2: {counter2}</p>

      <button onClick={incrementx} className='bg-green-400 p-2 mt-2'>Inc X</button>

      <button onClick={changeCounter1} className='bg-blue-400 p-2 mt-2'>Change Counter1</button>

      <button onClick={changeCounter2} className='bg-blue-400 p-2 mt-2'>Change Counter2</button>

    </div>
  )
}
