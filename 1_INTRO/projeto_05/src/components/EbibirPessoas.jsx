const ExibirPessoas = ({pessoas, myFunction}) => {
    const {id, nome, idade, foto, ativo} = pessoas


    return (
        <>
        <div className="pessoas-main">
            <div className="pessoa-container">
                 <h1>Nome: {nome}</h1>
                <p>Idade: {idade}</p>
                <div>
                    <img src={foto} alt={`Foto da pessoa cujo nome é ${nome} e tem ${idade} anos`} />
                </div>
                {ativo && 
                    <p>Status: <span className="status-true">Disponível</span></p>
                }
                {ativo || 
                    <p>Status: <span className="status-false">Indisponível</span></p>
                }
                <button onClick={myFunction}>Clique</button>

            </div>
        </div>   
        </> 
    )
}

export default ExibirPessoas