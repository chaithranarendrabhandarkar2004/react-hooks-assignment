import React, { useState } from 'react'
import './App.css'

const App = () => {

  const [count, setCount] = useState(0);
  const [isVisible,setIsVisible] = useState(false)

  return (
    <div className='container'>
      {isVisible && <p>A counter is most commonly a digital sequential circuit that counts the number of clock pulses or events using connected flip-flops</p>}
      <center><div className='box'>
        <div className='circle'>{count}</div>
        <span>
        <button onClick={()=>{setCount(prev=>prev + 1)}}>Increment</button>
        <button onClick={()=>{setCount(prev=> prev>0 ? prev-1 : prev)}}>Decrement</button>
        <button onClick={()=>{setCount(0)}}>Reset</button>
        <button onClick={()=>setIsVisible(!isVisible)}>Show/Hide Paragraph</button>
        </span>
      </div>
      </center>
    </div>
  )
}

export default App