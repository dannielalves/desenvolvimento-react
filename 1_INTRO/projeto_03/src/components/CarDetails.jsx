const CarDetails = ({car}) => {
    // const {car} = props
    const {brand, KM, color} = car
    return (
        <>
        <p>É um carro da marca {brand}, com {KM} Km rodados na cor {color}.</p>

        </>
    )

}

export default CarDetails