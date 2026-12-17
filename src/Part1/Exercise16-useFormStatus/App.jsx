import React, { useFormStatus } from 'react-dom'
import './App.css'
function SubmitButton(){
const {pending} = useFormStatus()
  return(
    <button disabled={pending}>{pending? 'Submitting...':'Submit Feedback'}</button>
  )
}

async function handleSubmit(){
await new Promise(resolve => setTimeout(resolve,2000))
}


const App = () => {

  return (
    <div className='app'>
      <form action={handleSubmit}><SubmitButton/></form>
    </div>
  )
}

export default App