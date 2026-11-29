import { useState } from 'react'


import './App.css'
import ListRender from './components/ListRender'
import ConditionalRender from './components/ConditionalRender'
import ShowUserName from './components/ShowUserName'
import CardDetails from './components/CardDetails'
import CarDetails from './components/CarDetails'
import ComputerDetails from './components/ComputerDetails'
import PeopleDetails from './components/PeopleDetails'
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


const pessoas = [
  {
    id: 1,
    nome: "Carlos Henrique",
    idade: 28,
    profissao: "Desenvolvedor de Software",
    email: "carlos@email.com",
    ativo: true,
    endereco: {
      cidade: "Fortaleza",
      estado: "CE",
      bairro: "Centro"
    },
    habilidades: ["JavaScript", "React", "Node.js"],
    empresa: {
      nome: "Tech Solutions",
      cargo: "Desenvolvedor Front-end",
      salario: 6500
    }
  },
  {
    id: 2,
    nome: "Mariana Oliveira",
    idade: 32,
    profissao: "Designer Gráfica",
    email: "mariana@email.com",
    ativo: true,
    endereco: {
      cidade: "São Paulo",
      estado: "SP",
      bairro: "Pinheiros"
    },
    habilidades: ["Photoshop", "Illustrator", "Figma"],
    empresa: {
      nome: "Creative Studio",
      cargo: "Designer Sênior",
      salario: 7200
    }
  },
  {
    id: 3,
    nome: "Roberto Almeida",
    idade: 45,
    profissao: "Engenheiro Civil",
    email: "roberto@email.com",
    ativo: false,
    endereco: {
      cidade: "Belo Horizonte",
      estado: "MG",
      bairro: "Savassi"
    },
    habilidades: ["AutoCAD", "Revit", "Gestão de Projetos"],
    empresa: {
      nome: "Construtora Horizonte",
      cargo: "Engenheiro Responsável",
      salario: 9500
    }
  },
  {
    id: 4,
    nome: "Juliana Santos",
    idade: 25,
    profissao: "Analista de Marketing",
    email: "juliana@email.com",
    ativo: true,
    endereco: {
      cidade: "Recife",
      estado: "PE",
      bairro: "Boa Viagem"
    },
    habilidades: ["SEO", "Google Ads", "Marketing Digital"],
    empresa: {
      nome: "Digital Growth",
      cargo: "Analista de Marketing",
      salario: 4800
    }
  },
  {
    id: 5,
    nome: "Fernando Costa",
    idade: 37,
    profissao: "Administrador",
    email: "fernando@email.com",
    ativo: true,
    endereco: {
      cidade: "Curitiba",
      estado: "PR",
      bairro: "Batel"
    },
    habilidades: ["Liderança", "Excel", "Gestão Financeira"],
    empresa: {
      nome: "Global Business",
      cargo: "Gerente Administrativo",
      salario: 8800
    }
  }
];


  return (
    <>
      {/* <ListRender/>
      <ConditionalRender/> */}
      {/* <ShowUserName name="Daniel" age={40} user={user} userName={userName} />       */}
      {/* <CardDetails card={card}/> */}
      {/* <CarDetails car={car}/> */}

{/* 
        <ComputerDetails computador={computer.computer1}/>
        <ComputerDetails computador={computer.computer2}/>
        <ComputerDetails computador={computer.computer3}/> */}


        <PeopleDetails pessoas={pessoas[0]}/>
        <PeopleDetails pessoas={pessoas[1]}/>
        <PeopleDetails pessoas={pessoas[2]}/>
        <PeopleDetails pessoas={pessoas[3]}/>
        <PeopleDetails pessoas={pessoas[4]}/>
    </>
  )
}

export default App
