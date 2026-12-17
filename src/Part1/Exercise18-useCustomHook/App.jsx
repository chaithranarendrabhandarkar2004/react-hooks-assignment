import React, { useState } from 'react'
import useLocalStorage from './useLocalStorage'
import { useDebounce } from './useLocalStorage'
import { useOnlineStatus } from './useLocalStorage'
import './App.css'

const App = () => {
  const [username,setUsername] = useLocalStorage('username','')
  const [search, setSearch] = useState('')
  const debouncedSearch = useDebounce(search,500)
  const Onlinestate = useOnlineStatus()

  return (
    <div className='app'>
    <p>{Onlinestate ? 'online' : 'offline'}</p>
    <input type="text" value={username} onChange={(e)=> setUsername(e.target.value)} />
    <h2>{username}</h2>
    <input type="text" value={search} onChange={(e)=> setSearch(e.target.value)} />
    <h1>{debouncedSearch}</h1>
    
    </div>
  )
}

export default App