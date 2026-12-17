import React, { useState,useCallback } from 'react'
import ChildComponent from './ChildComponent'
import './App.css'

const App = () => {
  const [searchText, setSearchText] = useState('')
  const [count, setCount] = useState(0)

  const handleSearch = useCallback(() => {
    console.log(searchText)
  }, [searchText])

  function handleSearchChange(e) {
    setSearchText(e.target.value)
  }
  return (
    <>
    <div className='child-component'>
      <div className='header'>
        <h1>useCallback Hook</h1>
      <input
        type="text"
        value={searchText}
        onChange={handleSearchChange}
      />
      <ChildComponent searchText={searchText}
      handleSearch={handleSearch} />
      <h1>Count: {count}</h1>
      <button onClick={() => setCount(count + 1)}>Increment Count</button>
       </div>
    </div>
    </>
  )
}

export default App