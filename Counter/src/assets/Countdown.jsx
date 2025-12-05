import React, { useEffect, useState } from 'react'

export default function Countdown() {
    let [input, setInput]  = useState("");
    let [count, setCount]  = useState(null);

    useEffect(() => {
        if(count === null || count === 0) return;

        const timer = setInterval(() => {
            setCount((count) => count + 1);
        }, 1000);

        return() => clearInterval(timer);
    }, [count]);

  return (
    <div>
        <h2>Countdown Timer</h2>

        <input type="number" value={input} onChange={(e) => setInput(e.target.value)} placeholder='Enter seconds' />   
        <button onClick={() => setCount(Number(input))}>Start</button> 
    </div>
  )
}
