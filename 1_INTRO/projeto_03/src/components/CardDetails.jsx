
const CardDetails = (props) => {
    const {card} = props
    const {title, author} = card     

    return (
        <>
                <h2>Mensagem: {title}</h2>
                <h3>Autor: {author}</h3>
        </>
    )
}

export default CardDetails