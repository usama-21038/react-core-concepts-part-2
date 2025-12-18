import Counter from './Counter' ;
import Batsman from './Batsman' ;
import './App.css'

function App() {

  function handleClick() {
    alert("button clicked")
  }

  const handleClick3 = () => {
    alert("button clicked 3")
  }

  return (
    <>
      <h1>Vite + React</h1>
      <Batsman> </Batsman>
      <Counter> </Counter>
   


     {/* <button onClick="handleClick()">click me</button> */}
     <button onClick={handleClick}>click me</button>
    
     <button onClick={function handleClick2(){
      alert("button clicked 2")
     }}>click me2</button>

     <button onClick={handleClick3}>clickMe 3</button>

     <button onClick={() => {
       alert("button clicked 4")
     }}>clickMe 4</button>
    </>
  )
}

export default App
