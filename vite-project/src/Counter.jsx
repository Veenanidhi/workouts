import {useState} from "react";
import "./App.css"

function Counter(){
    //setCoount is a update function that updates the state of count
   const [count, setCount] = useState(0);

   const increment =() =>{
    setCount(prevCount => prevCount + 1);
   }
    const decrement =() =>{
    setCount(prevCount => prevCount - 1);
   }
   const reset =() =>{
    setCount(0);
   }

    return(
        <>
        <button className="button-count" onClick={increment}>Increment</button>
        <button className="button-count" onClick={decrement}>Decrement</button>
        <button className="button-count" onClick={reset}>Reset</button>
        <p className="count" >Count: {count}</p>
        </>
    );
}
export default Counter;