import React, { useDeferredValue, useState } from 'react'
import './App.css'
const App = () => {

  const items = Array.from({length:5000}, (_,i)=> i + 1)
  const [search, setsearch] = useState('')
  const deferredSearch = useDeferredValue(search)
  const filteredItems = items.filter((item)=>item.toString().includes(deferredSearch))

  return (
    <div className='app'>
      <input type="number" value={search} onChange={(e) => setsearch(e.target.value)} placeholder='Search numbers'/>
       <p>{filteredItems.length}</p>
       <h1>{search !== deferredSearch ? 'Updating results..' : '  ' }</h1>
       <ul>{filteredItems.map((item) => (
        <li key={item}>Number: {item}</li>
       ))}</ul>
    </div>
  )
}

export default App