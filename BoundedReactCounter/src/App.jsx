import { useState } from 'react'
import './App.css'

function Counter() {
  const [count, setCount] = useState(0);
  function increment(){
    if(count!==20)
    setCount(count+1);
  }
  function decrement(){
    if(count!==0)
    setCount(count-1);
  }
 

  return (
    <>
     <p>{count}</p>
    <button onClick={increment}>
      INCREASE
    </button>
    <button onClick={decrement}>
      DECREASE   
    </button>
      
    </>
  )
}

export default Counter
