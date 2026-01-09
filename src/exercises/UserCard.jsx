
function UserCard({user}){
    
    const { name, email, address, skills } = user;
    const { city, country } = address;


    return(
        <>
            <h2>{name}</h2>
            <p>{email}</p>
            <p>{city}, {country}</p>
            <ul>
                {skills.map((skill, index) => (
                    <li key={index}>{skill}</li>
                ))}
            </ul>
            
        </>
    )
}

export default UserCard