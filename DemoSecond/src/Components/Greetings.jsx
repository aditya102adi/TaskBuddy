import React from 'react'

import Home from "./Home"

export default function Greetings(props) {
    let greet = "Good Morning";
    return (
        <div>
            <h3>Heyy {props.nameKey} how you doing.</h3>
            <h3>Your age is {props.ageKey}.</h3>
            <Home greetKey={greet} /> 
        </div>
    )
}
