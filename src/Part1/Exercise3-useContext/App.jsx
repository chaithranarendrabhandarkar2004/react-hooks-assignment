import { createContext, useState} from "react";
import React from 'react'
import AppNavbar from "./AppNavbar";
import './App.css'


const ThemeContext= createContext()
const App = () => {
  
  const [theme, setTheme] = useState('light')

  return (
    <>
      <ThemeContext.Provider value={{ theme , setTheme}}>
        <div id='container' style={{backgroundColor:theme==='light'?'rgb(247, 224, 227)':'black'}}>
          <AppNavbar/>
        </div>
        
      </ThemeContext.Provider>
    </>
  )
}

export default App
export {ThemeContext}