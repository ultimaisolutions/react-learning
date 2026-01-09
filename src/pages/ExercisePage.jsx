import Temperature from "../exercises/Temperature"
import UserCard from '../exercises/UserCard'

function ExercisePage(){

    return(
        <div>
            <UserCard user={{
                name: "Alice Smith",
                email: "alice@example.com",
                address: {
                city: "New York",
                country: "USA"
                },
                skills: ["React", "JavaScript", "CSS"]
            }}/>
        </div>
    )
}

export default ExercisePage