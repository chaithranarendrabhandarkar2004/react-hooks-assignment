import { useEffect, useState } from "react"

export const useDebounce = (value, delay) => {
  const [debouncedValue, setDebouncedValue] = useState(value)
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(value)
    }, delay);

    return () => {
      clearTimeout(timer)
    }
  }, [value, delay])
  return debouncedValue
}

const useLocalStorage = (key, initialValue) => {
  const savedValue = JSON.parse(localStorage.getItem(key))
  const [value, setValue] = useState(savedValue !== null ? savedValue : initialValue)
  useEffect(() => {

    localStorage.setItem(key, JSON.stringify(value))
  }, [key, value])
  return [value, setValue]
}

  export const useOnlineStatus= () =>{
  const [isOnline, setIsOnline] = useState(navigator.onLine)
  useEffect(() => {
     window.addEventListener('online',handleOnline)
     window.addEventListener('offline',handleOffline)
    
    function handleOnline(){
         setIsOnline(true)
        }
     function handleOffline(){
         setIsOnline(false)
    }
     return () => {
      window.removeEventListener('online',handleOnline)
       window.removeEventListener('offline',handleOffline)
      }
    
  }, [])
    return isOnline
}

export default useLocalStorage