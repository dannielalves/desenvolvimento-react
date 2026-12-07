const UserDetails = ({name, age, job}) => {
    return (
        <>
            <h2>{name}</h2>
            <p>Profissão: {job}</p>
            <p>Idade: {age}</p>
            {age >=18 ? <div><p>Pode tirar habilitação</p> <p>Maravilha</p></div> : <p>Menor de idade</p>}
        
        </>
    )
}

export default UserDetails
