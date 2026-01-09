import {useState, useEffect} from 'react'
import TodoForm from './TodoForm';

function TodoList(){

    const [todos, setTodos] = useState([]);     //Each todo is an object: {id, text, completed}
    const [filters, setFilter] = useState('all');

    useEffect(() => {
        
        const activeTodos = todos.filter(todo => !todo.completed); //returns an array of active todos
        const activeCount = activeTodos.length; //Counts the length of the active todos array that we've just retreived
        
        document.title = `${activeCount} tasks remaining`;
    },[todos])

    function AddTodo(task){
        const newTodo = {
            id: Date.now(),
            text: task,
            completed: false
        };
        setTodos([...todos, newTodo]);
    }

    function CompleteTodo(id){
        setTodos(todos.map((todo) => {
            if(todo.id === id) {
                return {...todo, completed: !todo.completed};
            }
            else{
                return todo;
            }
        }));
    }

    function DeleteTodo(id){
        setTodos(todos.filter((todo) => {
            if(todo.id === id) {
                return false //false in filter removes the item
            }
            else{
                return true //true in filter() keeps the item
            }
        }))
    }

    const filteredTodos = todos.filter((todo) => {
            if(filters === 'all'){
                return true;
            }
            if(filters === 'active'){
                return !todo.completed;
            }
            if(filters === 'completed'){
                return todo.completed;
        }
    })

    return(
        <>
            <div className="todo-container">
                <h2>My Todo List</h2>
                <p>Total: {todos.length} todos</p>
                <TodoForm
                onAddTodo={AddTodo}/>                
                <ul>
                    {filteredTodos.map((todo) => (
                    <li className={todo.completed ? "todo-item completed" : "todo-item"} key={todo.id}>{todo.text}
                        <button 
                        className="todo-buttons"
                        onClick={() => CompleteTodo(todo.id)}
                        >Complete</button>
                        <button 
                        className="todo-buttons"
                        onClick={() => DeleteTodo(todo.id)}
                        >Delete</button>
                    </li>
                    ))}
                    
                </ul>
                <div className="todo-filter">
                    <h3>Apply filter:</h3>
                    <div className="filter-buttons">
                        <button
                        onClick={() => setFilter('all')}
                        >All</button>
                        <button
                        onClick={() => setFilter('active')}
                        >Active</button>
                        <button
                        onClick={() => setFilter('completed')}
                        >Completed</button>
                    </div>
                </div>
                
            </div>
        </>
    );
}

export default TodoList;