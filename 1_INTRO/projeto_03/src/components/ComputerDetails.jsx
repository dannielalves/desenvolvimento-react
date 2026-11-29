const ComputerDetails = ({computador}) => {
    const {tipo, processador, memoriaRam, ssd, novo} = computador
    return (
        <>
            <div>
                <h3>Configurações do Computador</h3>
                    <ul>
                        <li>Tipo: {tipo}</li>
                        <li>Processador: {processador}</li>
                        <li>Memória Ram: {memoriaRam}</li>
                        <li>SSD: {ssd}</li>
                        {novo && <li>Situação: Equipamento Novo</li>}
                        {novo || <li>Situação: Equipamento Usado</li>}
                    </ul>
            </div>
        </>
    )
}

export default ComputerDetails