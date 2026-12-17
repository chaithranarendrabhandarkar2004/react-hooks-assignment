import React, { useOptimistic, useState, useTransition } from 'react'
import './App.css'
const App = () => {
  const [comments, setComments] = useState([])
  const [optimisticComments, addOptimisticComment] = useOptimistic(comments, (currentComments, newComment) => {
    return [...currentComments, newComment]
  })
  const [comment, setComment] = useState('')
  const [error, setError] = useState('')
  const [isPending, startTransition] = useTransition()
  function handleAddComment() {
    if (!comment.trim()) {
      return
    }
    setError('')
    startTransition(async () => {
      addOptimisticComment(comment)
      await new Promise(resolve => setTimeout(resolve, 1500))
      if(comment.toLowerCase().includes('fail')){
        setError('Failed to Submit!')
        return
      }
      setComments(current => [...current, comment])
      setComment('')
    })
  }

  return (
    <div className='app'>
      <input type="text" value={comment} placeholder='Enter Your Comment' onChange={(e) => setComment(e.target.value)} />
      <button type='button' onClick={handleAddComment}>{isPending? 'Submitting' : 'Add Comment'}</button>
      {error && <p>{error}</p>}
      <div>{optimisticComments.map((i, index) => (<p key={index}>{i}</p>))}</div>
    </div>
  )
}

export default App