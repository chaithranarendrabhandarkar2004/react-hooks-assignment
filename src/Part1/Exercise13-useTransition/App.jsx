import React, { useState, useTransition } from 'react'
import './App.css'
const App = () => {
  const [activeTab, setactiveTab] = useState('Home')
  const [isPending, startTransition] = useTransition()

  function handleTabChange(tab){
     startTransition(() => setactiveTab(tab))
  }
  const items= Array.from({length:1000},(_,i) => i + 1)
  return (
    <>
      <nav className='nav'>
        <button onClick={() => handleTabChange('Home')}>Home</button>
        <button onClick={() => handleTabChange('About')}>About</button>
        <button onClick={() => handleTabChange('Contact')}>Contact</button>
      </nav>
    <div className='app'>
      {isPending && <p className='para'>Updating...</p>}
      {activeTab === 'Home' && (<>
      <p onClick={() => handleTabChange('Home')}>Welcome to Home</p>
      <ul className='list'>
          {items.map((item,index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
        </>
        )}
      {activeTab === 'About' && <p style={{height:'68vh'}} onClick={() => handleTabChange('About')}>Welcome to About</p>}
      {activeTab === 'Contact' && <p style={{height:'68vh'}} onClick={() => handleTabChange('Contact')}>Welcome to Contact</p>}
    </div>
    </>
  )
}

export default App