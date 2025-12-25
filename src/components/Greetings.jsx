function Greeting({name, age, hobby}){
    return (
        <div className="greeting">
            <h2>Hello, {name}!</h2>
            <p>You are {age} years old.</p>
            <p>Your hobby is: {hobby}</p>
        </div>
    );
}

export default Greeting;