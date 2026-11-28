import { useState } from 'react'


import './App.css'
import ListRender from './components/ListRender'
import ConditionalRender from './components/ConditionalRender'
import ShowUserName from './components/ShowUserName'

function App() {
  const [count, setCount] = useState(0)
  const user = {
    name:"Daniel", age:40, job:"Programador FullStack" 
  }
  return (
    <>
      {/* <ListRender/>
      <ConditionalRender/> */}
    <ShowUserName name="Daniel" age="40" user={user} />      
    </>
  )
}

export default App
