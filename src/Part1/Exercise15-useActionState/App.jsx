import React, { useActionState } from 'react'
import './App.css'
function feedbackAction(previousState, formData) {
  const name = formData.get('name')
  const feedback = formData.get('feedback')
  if (!name || !feedback) {
    return {
      message: 'Please enter your name and feedback.',
      error: true
    }
  }
  return {
    message: 'thank you Mrs/Ms '+ name +'! your feedback is submitted',
    error: false
  }
}

const App = () => {
  const [state, formAction, isPending] = useActionState(feedbackAction, { message: '', error: false })
  return (
    <div className='app'>
      <form action={formAction}>
        <p>Name</p>
        <input type="text" name='name' />
        <p>Feedback</p>
        <input type="text" name='feedback' />
        <button type='submit' disabled= {isPending}>{isPending?'Submitting...':'Submit Feedback'}</button>
      </form>
      <div style={{color:state.error?'red':'green'}}>{state.message}</div>

    </div>
  )
}

export default App