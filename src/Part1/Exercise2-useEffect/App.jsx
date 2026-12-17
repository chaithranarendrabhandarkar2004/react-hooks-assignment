import React, { useEffect, useState } from 'react'
import './App.css'

const App = () => {
    const [time, setTime] = useState(new Date())
    const [count, setCount] = useState(0)
    useEffect(() => {
        const timerId =
      setInterval(()=>{
       setTime( new Date())
      },1000)
    
      return () => {
        clearInterval(timerId)
      }
    }, [])

    useEffect(() => {
      document.title = "Count:" + count 
    }, [count])
    
    
  return (
    <div className='container'>
         <span><p>Live Clock</p></span> 
         <p>{count}</p>
       <div className='box'>
        <h1>{time.toLocaleTimeString()}</h1>
        <span><button onClick={()=> setCount(prev=>prev + 1)}>Increment</button>
        <button onClick={()=> setCount(prev=> prev>0 ? prev-1 : prev)}>Decrement</button></span>
       </div>
    </div>
  )
}

export default App