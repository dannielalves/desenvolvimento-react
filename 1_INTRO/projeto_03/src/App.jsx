import { useState } from 'react'


import './App.css'
import ListRender from './components/ListRender'
import ConditionalRender from './components/ConditionalRender'
import ShowUserName from './components/ShowUserName'

function App() {
  const [count, setCount] = useState(0)

  //Passando objeto para o props
  const user = {
    name:"Daniel", age:40, job:"Programador FullStack" 
  }

  //Passando variável por state para props
  const [userName] = useState("Maria")
  return (
    <>
      {/* <ListRender/>
      <ConditionalRender/> */}
    <ShowUserName name="Daniel" age="40" user={user} userName={userName} />      
    </>
  )
}

export default App
