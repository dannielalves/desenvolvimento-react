import { useState } from 'react'


import './App.css'
import ListRender from './components/ListRender'
import ConditionalRender from './components/ConditionalRender'
import ShowUserName from './components/ShowUserName'
import CardDetails from './components/CardDetails'
import CarDetails from './components/CarDetails'
import ComputerDetails from './components/ComputerDetails'
import PeopleDetails from './components/PeopleDetails'
import MyCars from './components/MyCars'
import Container from './components/Container'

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


const carros = [
  {
    id: 1,
    marca: "Toyota",
    modelo: "Corolla",
    ano: 2024,
    cor: "Prata",
    preco: 145000,
    disponivel: true,
    imagem: "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=800",
    especificacoes: {
      motor: "2.0 Flex",
      potencia: "177 cv",
      cambio: "Automático",
      combustivel: "Flex"
    },
    opcionais: [
      "Ar-condicionado",
      "Câmera de ré",
      "Bancos de couro",
      "Central multimídia"
    ]
  },
  {
    id: 2,
    marca: "Honda",
    modelo: "Civic",
    ano: 2023,
    cor: "Preto",
    preco: 158000,
    disponivel: true,
    imagem: "https://images.unsplash.com/photo-1594070319944-7c0cbebb6f58?w=800",
    especificacoes: {
      motor: "1.5 Turbo",
      potencia: "173 cv",
      cambio: "CVT",
      combustivel: "Gasolina"
    },
    opcionais: [
      "Teto solar",
      "Piloto automático",
      "Sensor de estacionamento"
    ]
  },
  {
    id: 3,
    marca: "Volkswagen",
    modelo: "Golf",
    ano: 2020,
    cor: "Branco",
    preco: 112000,
    disponivel: true,
    imagem: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800",
    especificacoes: {
      motor: "1.4 TSI",
      potencia: "150 cv",
      cambio: "Automático",
      combustivel: "Gasolina"
    },
    opcionais: [
      "Ar-condicionado digital",
      "Sensor de chuva",
      "Rodas de liga leve"
    ]
  },
  {
    id: 4,
    marca: "BMW",
    modelo: "320i",
    ano: 2024,
    cor: "Azul",
    preco: 285000,
    disponivel: true,
    imagem: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800",
    especificacoes: {
      motor: "2.0 Turbo",
      potencia: "184 cv",
      cambio: "Automático",
      combustivel: "Gasolina"
    },
    opcionais: [
      "Bancos esportivos",
      "Teto solar",
      "Assistente de estacionamento",
      "Faróis LED"
    ]
  },
  {
    id: 5,
    marca: "Jeep",
    modelo: "Compass",
    ano: 2022,
    cor: "Cinza",
    preco: 135000,
    disponivel: true,
    imagem: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=800",
    especificacoes: {
      motor: "1.3 Turbo",
      potencia: "185 cv",
      cambio: "Automático",
      combustivel: "Flex"
    },
    opcionais: [
      "Tração 4x4",
      "Central multimídia",
      "Câmera de ré",
      "Controle de estabilidade"
    ]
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


        {/* <PeopleDetails pessoas={pessoas[0]}/>
        <PeopleDetails pessoas={pessoas[1]}/>
        <PeopleDetails pessoas={pessoas[2]}/>
        <PeopleDetails pessoas={pessoas[3]}/>
        <PeopleDetails pessoas={pessoas[4]}/> */}

       {/* {pessoas.map((pessoa) => (
          <PeopleDetails key={pessoa.id} pessoas={pessoa}/>
       ))} */}

       {carros.map((carro) => (
        <MyCars key={carro.id} carros={carro}/>
       ))} 

      <Container myValue="15%">
        <h3>Endereço: Rua Major Facundo, 450</h3>
        <h3>Centro - Fortaleza - Ceará</h3>
      </Container>

    </>
  )
}

export default App
