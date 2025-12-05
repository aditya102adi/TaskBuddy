//Using the useEffect make a timer

import React, { useEffect, useState } from 'react'

export default function Clock() {

    let [count, setCount] = useState(0);

    useEffect(() => {
        setTimeout(() => {
            setCount((count) => count + 1);
        },1000)
    });

    return (
        <div>
            <h2>Timer: {count}</h2>
        </div>
    )
}
