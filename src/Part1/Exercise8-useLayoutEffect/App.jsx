import React, { useLayoutEffect, useRef, useState } from 'react'
import './App.css'
const App = () => {
  const [height, setHeight] = useState(0)
  const [isVisible, setIsVisible] = useState(false)
  const [extraText, setExtraText] = useState('')
  const ref = useRef(null)

  useLayoutEffect(() => {
    if (ref.current) {
      setHeight(ref.current.offsetHeight)
    }
  }, [isVisible, extraText])


  return (
    <div className='App'>
      <div style={{ position: 'relative', top: '400px' }}>
        <center><button onClick={() => setIsVisible(!isVisible)}>
          {isVisible ? 'Hide Info' : 'Show Info'}
        </button></center>
        {isVisible && (
          <div ref={ref} className='info-panel' style={{ margin: '20px', padding: '40px', border: '3px solid black', position: 'absolute', top: `-${height}px` }}>
            <h1>useLayoutEffect Demo</h1>
            <p>Height: {height}px</p>
            <p>{extraText}</p>
            <button
              className='btn'
              onClick={() => setExtraText('This is additional text. The panel should become taller when this paragraph appears.')}
            >
              Add More Text
            </button>
            <p>useLayoutEffect is similar to useEffect, but it's called synchronously after all DOM mutations.</p>
          </div>
        )}
      </div></div>

  )
}

export default App