const ChangeMessageState = ({handleMessage}) => {
    const messages = ["Seja bem-vindo!", "Olá, tudo bem?", "Em que posso ajudar?"]


    return (
        <>
            {messages.map((message, index)=> (
                <button key={index} onClick={()=> {
                    handleMessage(message)
                }}>Mensagem: {index + 1}</button>
            ))}
        </>
    )
}

export default ChangeMessageState