import Button from "./assets/button";
import Home from "./Components/Home";
import About from "./Components/About";
import Contact from "./Components/Contact";
import Greeting from "./Components/Greeting";

function App() {
  let name = "Aditya";
  let age = 23;
  return (
    <>
      <h1>Hey - {name} and your age is {age} </h1>
      <Greeting nameKey={name} ageKey = {age}/>


      <Button />
      
      <Home />
      <About />
      <Contact />


    </>
  )

}

export default App;