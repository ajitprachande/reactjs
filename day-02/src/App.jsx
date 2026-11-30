import { useState } from 'react';
import './App.css';

function App() {
    // variable and function
  const [count, setCount] = useState(0);
  const [countToSet, SetToCountSet] = useState(0);

  // const incrementHandler = (numValue) => {
  //   setCount((prevVal) => prevVal + 1)
  // }
  // const DecrementHandler = (numVal) => {
  //   setCount((prevVal) => prevVal - 1)
  // }

  return (
    <>
      <h1>Counter {count}</h1>
      <h3 className='card'>Counter is {count}</h3>

      <div className='p-2 mt-4'>
        <button onClick={() => { setCount(count + 1) }} className='btn'>Increase</button>
        <button onClick={() => { setCount((count) => Math.max(count - 1, 0)) }} className='btn'>Decrease</button>
        <button onClick={() => { setCount((count) => 0) }} className='btn'>Reset</button>
      </div>

      <div>
        <input type="number" value={countToSet} name="counter" placeholder="Enter to counter to count" className='border-3 p-2 rounded-xl' onChange={(e) => SetToCountSet(e.target.value)} />
        <button onClick={() => { setCount(countToSet), SetToCountSet(0) }} className='p-2 m-3 border-3 rounded-xl'> Set to {countToSet}</button>
      </div>

    </>
  )

}
export default App;