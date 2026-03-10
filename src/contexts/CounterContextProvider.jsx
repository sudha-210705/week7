import { useState } from "react"
import { CounterContext } from "./CounterContext"

export default function CounterContextProvider({ children }) {

  const [counter1, setCounter1] = useState(100)
  const [counter2, setCounter2] = useState(100)

  const changeCounter1 = () => {
    setCounter1(prev => prev + 1)
  }

  const changeCounter2 = () => {
    setCounter2(prev => prev + 1)
  }

  return (
    <CounterContext.Provider
      value={{
        counter1,
        changeCounter1,
        counter2,
        changeCounter2
      }}
    >
      {children}
    </CounterContext.Provider>
  )
}

