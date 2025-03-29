import './App.css'
import { add, diff, mult, divide as div} from './utils/math/math'

function App() {
  

  const sum = add(2,4);
  const subs = diff(12,8);
  const gonfole = mult(7,2) 
  const divide = 24/3;
  const something = div(25,5);
  console.log(sum, subs, gonfole,divide, something);

  return (
    <>
     
      <h1>Vite + React</h1>
      
      
    </>
  )
}

export default App 
