import { useState } from 'react'
import './App.css'
//Importa o componnete ExibirPessoas
import ExibirPessoas from './components/EbibirPessoas'
//Importar componente ExecuteFunction
import ExecuteFunction from './components/ExecuteFunction'
//Import componente Message
import Message from './components/Message'
//Import componente ChangeMessageState
import ChangeMessageState from './components/ChangeMessageState'
//
import UserDetails from './components/UserDetails'
function App() {
  
  const pessoas = [
  {
    id: 1,
    nome: "Daniel",
    idade: 40,
    foto: "https://randomuser.me/api/portraits/men/32.jpg",
    ativo: true
  },
  {
    id: 2,
    nome: "Maria",
    idade: 28,
    foto: "https://randomuser.me/api/portraits/women/44.jpg",
    ativo: false
  },
  {
    id: 3,
    nome: "João",
    idade: 35,
    foto: "https://randomuser.me/api/portraits/men/45.jpg",
    ativo: true
  },
  {
    id: 4,
    nome: "Ana",
    idade: 24,
    foto: "https://randomuser.me/api/portraits/women/68.jpg",
    ativo: true
  },
  {
    id: 5,
    nome: "Pedro",
    idade: 31,
    foto: "https://randomuser.me/api/portraits/men/75.jpg",
    ativo: false
  }
];

//  pessoas.map((pessoa) => {
//     function Message(pessoa) {
 
//     console.log("Clicou em " + pessoa.nome)
//   }
//   })

  function showMessage()  {
    
        console.log("Clicou")
  
  }

//State LIFT
const [message, setMessage] = useState("")

const handleMessage = (msg) => {
  setMessage(msg)
}
/* DESAFIO */
const users = [
  {id: 1, name: "Daniel", job: "Programaador", age: 41 },
  {id: 2, name: "Marta", job: "Professora", age: 31 },
  {id: 3, name: "Tânia", job: "Diretora", age: 43 },
  {id: 4, name: "Carlos", job: "Estudante", age: 15 },
]

  return (
    <>
    
       {/* <Message msg={message}/>
       <ChangeMessageState handleMessage={handleMessage}/>
      {pessoas.map((pessoa, id) => (
        <ExibirPessoas key={id} pessoas={pessoa} myFunction={showMessage}/>
      ))} */}

      {/* <ExecuteFunction myFunction={showMessage}/> */}

      {/* State Lift */}
     {/* DESAFIO */ }
     {users.map((user) => (
        <UserDetails key={user.id} name={user.name} job={user.job} age={user.age}/>
     ))}

    </>
  )
}

export default App
