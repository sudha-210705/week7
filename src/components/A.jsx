import {useContext, useRef, useEffect} from 'react'
import { CounterContext } from '../contexts/CounterContext'

export default function A() {

  let inputRef = useRef(null)
  let {counter1, changeCounter1, counter2, changeCounter2} = useContext(CounterContext)
  
  console.log("Component A rendered")
  
  useEffect(() => {
    inputRef.current.focus()
    //inputRef.current.play() - for playing videos
  }, [])
  
  return (
    <div className='text-center shadow-2xl p-10'>
      <div className="bg-white shadow-lg rounded-xl p-8 w-80 text-center">
        <p className="text-3xl font-semibold text-gray-800">
          Component A
        </p>
        <p className='text-2xl mt-10'>
          Counter 1: {counter1}
        </p>
        <p className='text-2xl mt-10'>
          Counter 2: {counter2}
        </p>
        
        <button onClick={changeCounter1} className='bg-blue-50 p-2 mt-10'>Change Counter1</button>
        
        <button onClick={changeCounter2} className='bg-blue-50 p-2 mt-10'>Change Counter2</button>
        <input ref={inputRef} type='text' className='border-4 mt-4'/>
      </div>
    </div>
  )
}
