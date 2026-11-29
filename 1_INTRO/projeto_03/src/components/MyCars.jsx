const MyCars = ({carros}) => {
    const {id, marca, modelo, ano, cor, preco, disponivel, imagem, especificacoes, opcionais} = carros
    const {motor, potencia, cambio, combustivel} = especificacoes
    return (
        <>
            {disponivel && <div className="my-cars">
                <div>
                            <h1>Carro número {id}</h1>
                        <ul>
                            <li>Marca: {marca}</li>
                            <li>Modelo: {modelo}</li>
                            <li>Ano: {ano}</li>
                            <li>Cor: {cor}</li>
                            <li>Preço: {preco.toLocaleString("pt-BR", {
                                                            style: "currency",
                                                            currency: "BRL"
                                                            })}
                            </li>
                            
                        </ul>
                </div>
                <div>
                    <img className="img-my-car" src={imagem} alt={`Carro da marca ${marca} e modelo ${modelo}`} />
                    <h2>Especificações:</h2>
                    <ul>
                        <li>Motor: {motor}</li>
                        <li>Potência: {potencia}</li>
                        <li>Câmbio: {cambio}</li>
                        <li>Combustível: {combustivel}</li>
                    </ul>
                    <h2>Opcionais:</h2>
                    <ul>
                        {opcionais.map((opcional, index) => (
                            <li key={index}>{opcional}</li>
                        ))}
                    </ul>
                </div>
            </div>}
        </>
    )
}

export default MyCars