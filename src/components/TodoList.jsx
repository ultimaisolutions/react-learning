import {useState} from 'react'

function TodoList(){

    const [todos, setTodos] = useState();
    //Each todo is an object: {id, text, completed}

    return(
        <>
            <div className="todo-container">
                <h2>My Todo List</h2>
                <p>Total: {todos.length} todos</p>
            </div>
        </>
    );
}

export default TodoList;