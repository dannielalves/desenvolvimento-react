import { useState } from 'react'
import './App.css'
//Importa o componnete ExibirPessoas
import ExibirPessoas from './components/EbibirPessoas'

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


  return (
    <>
      {pessoas.map((pessoa, id) => (
        <ExibirPessoas key={id} pessoas={pessoa}/>
      ))}

    </>
  )
}

export default App
