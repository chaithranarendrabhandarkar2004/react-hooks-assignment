import React, { useId } from 'react'
import './App.css'
const App = () => {

  function InputField({ label, type, error }) {
    const id = useId()
    const errorId = `${id}-error`

    return (
      <div>
        <label htmlFor={id}>{label}</label>
        <input type={type} id= {id} aria-describedby={error ? errorId : undefined}/>
       {error && <p id={errorId}>{error}</p>} 
      </div>
    )
  }

  return (
    <div className='app'>
        <InputField label = "Name"
            type = "text"
            error = "please enter your name"
        />

        <InputField label = "Email"
          type = "email"
        />

    </div>
  )
}

export default App