import {useState, useEffect} from 'react'



function Counter() {

    const [count, setCount] = useState(0);

    useEffect(() => {
        document.title = `Count: ${count}`;
    },[count])

    return(
        <div className="counter">
            <h2>Interactive Counter</h2>
            <p>Count: {count}</p>
             {count === 0
                ? <p>Start counting!</p>
                : count > 10
                    ? <p>Wow, that's a lot!</p>
                    : <p>You're doing great!</p>
            }
            <div className="counter-button-group">
                <button onClick={() => setCount(count+1)}>Increment</button>
                <button onClick={() => setCount(count-1)} disabled={count === 0}>Decrement</button>
                <button onClick={() => setCount(0)}>Reset</button>
            </div>

        </div>
    );
}

export default Counter