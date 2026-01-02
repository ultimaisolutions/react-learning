import {useState} from 'react';

function TodoForm(props){

    const [task, setTask] = useState('');
    return(
        <div className="todo-form">
            <h3>Todo List:</h3>
            <p>Please enter your task</p>
            <textarea 
            className="todo-form-input"
            onChange={(e) => setTask(e.target.value)}
            ></textarea>
            <br></br>
            <button className="todo-form-submit-button"
            onClick={() => props.onAddTodo(task)}>Submit</button>
        </div>


    );

}

export default TodoForm;