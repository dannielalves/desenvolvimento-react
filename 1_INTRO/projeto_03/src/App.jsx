import { useState } from 'react'


import './App.css'
import ListRender from './components/ListRender'
import ConditionalRender from './components/ConditionalRender'
import ShowUserName from './components/ShowUserName'
import CardDetails from './components/CardDetails'
import CarDetails from './components/CarDetails'
import ComputerDetails from './components/ComputerDetails'
function App() {
  const [count, setCount] = useState(0)

  //Passando objeto para o props
  const user = {
    name:"Daniel", age:40, job:"Programador FullStack" 
  }

  //Passando variável por state para props
  const [userName] = useState("Maria")

  //Paddando dados para desestruturação de objeto em props
  const card = {
        title:"Obrigado Senhor Jesus Cristo",
        author:"Daniel Alves"
    }

  const car = {
    brand:'Fiat',
    KM:145000,
    color:'Prata'
  }

  const computer = {
    computer1: {tipo:"Notebook", 
    processador:"Core i5",
    memoriaRam: "16GB",
    ssd: "256GB",
    novo: true},
    computer2: {tipo:"Desktop", 
    processador:"Core i3",
    memoriaRam: "8GB",
    ssd: "128GB",
    novo: false},
    computer3: {tipo:"Notebook", 
    processador:"Core i7",
    memoriaRam: "32GB",
    ssd: "512GB",
    novo: true},

  }

  return (
    <>
      {/* <ListRender/>
      <ConditionalRender/> */}
      {/* <ShowUserName name="Daniel" age={40} user={user} userName={userName} />       */}
      {/* <CardDetails card={card}/> */}
      {/* <CarDetails car={car}/> */}
        <ComputerDetails computador={computer.computer1}/>
        <ComputerDetails computador={computer.computer2}/>
        <ComputerDetails computador={computer.computer3}/>
    </>
  )
}

export default App
