import React, { useRef, useState } from 'react'
import './App.css' 

const App = () => {

const inputRef = useRef(null)
const [text, setText] = useState('')
const prevTextRef = useRef('')

  return (
    <>
    <div className='App'>
      <div className='input-section'>
        <h1>useRef- DOM Access</h1>
        <h2>Input for focus</h2>
        <input id="focusInput" type="text" placeholder='Input field' ref={inputRef} />
        <button onClick={() => inputRef.current.focus()}>Focus Input</button>
      </div>

        <div className='previous-value-section'>
          <h1>Previous Value Tracker</h1>
          <input id="previousValueInput" type="text" placeholder='Enter some text..' value={text} onChange={(e) => {
            prevTextRef.current = text
            setText(e.target.value)
          }} />
         <h2>Previous Value: {prevTextRef.current}</h2>
        </div>

    </div>
    </>
  )
}

export default App