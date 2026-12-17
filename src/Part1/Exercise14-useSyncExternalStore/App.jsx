import React, { useSyncExternalStore } from 'react'
import './App.css'
function subscribe (callback){
window.addEventListener('online',callback)
window.addEventListener('offline',callback)

return () => {window.removeEventListener('online',callback)
window.removeEventListener('offline', callback)}
}
function getSnapshot(){

    return navigator.onLine
  }

const App = () => {
  const isOnline = useSyncExternalStore(subscribe,getSnapshot)
  return (
   <center><div className='app'>{isOnline ? 'You are Online' : 'You are Offline'}</div></center> 
  )
}

export default App