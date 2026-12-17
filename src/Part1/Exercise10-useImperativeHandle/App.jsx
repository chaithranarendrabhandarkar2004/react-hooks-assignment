import React, { forwardRef, useImperativeHandle, useRef } from 'react'
import './App.css'
const TextInput = forwardRef((props,ref) =>{
   const inputRef = useRef(null)
 useImperativeHandle(ref,() => ({
    focus:() => {
       inputRef.current.focus()

       },
    clear:() => {
      inputRef.current.value=""
    }
   }))
  
    return (
    <div>
        <input type="text" ref={inputRef} />

    </div>
  )
})
const App = () => {
  const textinputref = useRef(null)
  return (
    <div className='app'>
        <TextInput ref={textinputref} />
        <span><button onClick= {() =>{textinputref.current.focus()}}>Focus</button>
        <button onClick={() =>{textinputref.current.clear()}}>Clear</button></span>
    </div>
  )
}


export default App