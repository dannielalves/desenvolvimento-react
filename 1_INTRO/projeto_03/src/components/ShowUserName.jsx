
const ShowUserName = (props) => {
    const {name, age, user, userName} = props
    const {name: name_u, age: age_u, job: job_u} = user //desestruturação de props
  return (
    <div>
        <h2>O nome do usuário é: {name} e tem {age} anos.</h2>
        <h2>O usuário {user.name} atualmente com {user.age} é {user.job}</h2>
        <h2>O usuário {name_u} atualmente com {age_u} é {job_u}</h2>
        <h2>UserName = {userName}</h2>

    </div>
  )
}

export default ShowUserName