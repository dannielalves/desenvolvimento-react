const PeopleDetails = ({pessoas}) => {
    const {id, nome, idade, profissao, email, ativo, endereco, habilidades, empresa} = pessoas
    const {cidade, estado, bairro} = endereco
    const {nome: nome_empresa, cargo, salario} = empresa
    return (
        <>
        {ativo && <div className="pessoa-div">
            <h1>{id} - {nome}</h1>
            <h2>Dados:</h2>
            <div>
                <ul>
                    <li>Idade: {idade}</li>
                    <li>Profissão: {profissao}</li>
                    <li>E-mail: {email}</li>
                    <li>Endereco: 
                        <ul>
                            <li>Cidade: {cidade}</li>
                            <li>Estado: {estado}</li>
                            <li>Bairro: {bairro}</li>
                        </ul>
                    </li>
                    <li>Empresa: 
                        <ul>
                            <li>Nome: {nome_empresa}</li>
                            <li>Cargo: {cargo}</li>
                            <li>Salário: R${salario}</li>
                        </ul>
                    </li>
                    <li>Habilidades: 
                        <ul>
                            {habilidades.map((habilidade, index) => (
                               <li key={index}>{habilidade}</li>
                            ))}
                        </ul>
                    </li>
                </ul>
            </div>

        </div>}
        </>
    )
}

export default PeopleDetails