import { useState } from "react";
import './App.css'


const App = ()=>{
  const [count , setCount] = useState(0)
  const increment = ()=>{
    setCount(count + 1)
  }

  const decrement = ()=>{
    count == 0 ? setCount(0) : setCount(count-1)
  }

  const reset = ()=>{
    setCount(0);
  }


  return(
    <>
    <h1>Counter Application</h1>
    <h1 id="count"><strong>{count}</strong></h1>
    <button onClick={increment}>Increment</button>
    <button className="decrement" onClick={decrement}>Decrement</button>
    <button className="reset" onClick={reset}>Reset</button>
    </>
  )
}



export default App