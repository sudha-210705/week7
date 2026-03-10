import { useContext } from 'react'
import { CounterContext } from '../contexts/CounterContext'
import { useTest } from '../Store/ZustStore'

export default function C() {

  let y = useTest((state) => state.y)
  let incrementY = useTest((state) => state.incrementy)
  const incrementX = useTest(state => state.incrementx)

  console.log("Zustand:", useTest.getState())

  let { counter1, changeCounter1, counter2, changeCounter2 } = useContext(CounterContext)

  console.log("Component C rendered")

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <div className="bg-white shadow-lg rounded-xl p-8 w-80 text-center">

        <p className="text-3xl font-semibold text-gray-800">
          Component C
        </p>

        <p className='text-2xl mt-6'>
          Counter 1: {counter1}
        </p>

        <p className='text-2xl mt-6'>
          Zustand Y: {y}
        </p>

        <button onClick={incrementX} className='bg-blue-50 p-2 mt-4'>
          Inc X
        </button>

        <button onClick={changeCounter2} className='bg-blue-50 p-2 mt-4'>
          Change Counter2
        </button>

        <button onClick={incrementY} className='bg-blue-50 p-2 mt-4'>
          Inc Y
        </button>

      </div>
    </div>
  )
}
