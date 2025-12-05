import { useState } from "react";
import ClassCompo from "./Components/ClassCompo";
import Greeting from "./Components/Greetings"

//Parent
function App() {  
  
  let [name, setName] = useState("Adi")
  let update = () => {
    setName("Ok!!")
  }
  return(
    <div>
        <h1>Hey {name}</h1>
        <button onClick={update}>Click Me</button>
    </div>
  )
}

export default App;