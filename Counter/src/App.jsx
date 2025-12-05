import React from 'react'
import Clock from './Clock';

import { useEffect } from 'react';
import { useState } from 'react'
import Countdown from './assets/Countdown';

export default function App() {
  let[count, countSet] = useState(0)

  let increment = () => {
    countSet(count + 1);
  }

  let decrement = () => {
    countSet(count - 1);
  }

  let reset = () => {
    countSet(0);
  }

  useEffect(() => console.log("You clciked"),[count]);

  return (
    <div>
      <h1>Count: {count}</h1>
      <button onClick={increment}>+</button>
      <button onClick={decrement}>-</button>
      <button onClick={reset}>Reset</button>

      <Clock />

      <Countdown />
    </div>
  )
}
