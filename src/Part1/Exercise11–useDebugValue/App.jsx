import React, { useDebugValue, useEffect, useState } from 'react'
import './App.css'
function useOnlineStatus(){
  const [isOnline, setisOnline] = useState(navigator.onLine)

    useDebugValue(isOnline ? 'online' : 'offline' )

  useEffect(() => {
    window.addEventListener('online',handleOnline)
    window.addEventListener('offline',handleOffline)

    function handleOnline(){
      setisOnline(true)
    }
    function handleOffline(){
      setisOnline(false)
    }
    return () => {
      window.removeEventListener('online',handleOnline)
      window.removeEventListener('offline',handleOffline)
    }
  }, [])
  
  return isOnline
}
const App = () => {

const isOnline = useOnlineStatus()
  
  return (
    <div className='app'>
      {isOnline ? 'online' : 'offline'}
    </div>
  )
}

export default App