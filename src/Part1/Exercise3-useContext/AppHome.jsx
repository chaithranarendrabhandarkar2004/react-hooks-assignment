import React, { useContext } from 'react'
import { ThemeContext } from './App'

const AppHome = () => {
    const {theme , setTheme}= useContext(ThemeContext)
    
    function handle(){
       if(theme === 'light')
        setTheme('Dark')
       else
        setTheme('light')
    }

  return (
    <div>

        <button onClick={handle}>change theme</button>

    </div>
  )
}

export default AppHome