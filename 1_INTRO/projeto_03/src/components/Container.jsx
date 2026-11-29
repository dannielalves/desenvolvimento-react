const Container = ({children, myValue}) => {
    return (
        <>
            <div>
                <h1>Temos mais modelos em nossa loja</h1>
                {children}
                <h3>Descontos de até {myValue} em novos e usados.</h3>
            </div>
        </>
    )
}

export default Container