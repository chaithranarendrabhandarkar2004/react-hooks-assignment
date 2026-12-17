import React, { useMemo, useState} from 'react'
import './App.css'

const numbers = Array.from({length: 1000}, (_, i) => i + 1)
const App = () => {
  const [count, setCount] = useState(0)
  
  const Evennumbers = useMemo(() => {
    console.log('Calculating even numbers...')
    return numbers.filter((number) => number % 2 === 0)
  }, [numbers])

  const sortedEvenNumbers = useMemo(() => {
    console.log('Calculating sorted even numbers...')
    const copiedNumbers = [...Evennumbers]
    return copiedNumbers.sort((a, b) => a - b)
  }, [Evennumbers])

  return (

    <div className="App">
      <p>You clicked {count} times</p>
      <p>Even numbers: {Evennumbers.length}</p>
      <p>First Even Number:{Evennumbers.slice(0,10).join(', ')}</p>
      <p>Sorted Even Numbers: {sortedEvenNumbers.slice(0,10).join(', ')}</p>
      <button onClick={() => setCount(count + 1)}>
        Click Me
      </button>
    </div>
  )
}

export default App