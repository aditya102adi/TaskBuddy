import React from 'react'

export default function Greeting(props) {
  return (
    <div>
        <h1>Hello {props.nameKey}, How are you</h1>
        <h1>Your age is {props.ageKey}</h1>
    </div>
  )
}
