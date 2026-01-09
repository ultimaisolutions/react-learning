import '../App.css'
import Greeting from '../components/Greetings'
import Card from '../components/Card'
import Navbar from '../components/Navbar'
import Counter from '../components/Counter'
import TodoList from '../components/TodoList'
import { useState } from 'react'
import UserList from '../components/UserList'
import { Routes, Route, Link } from 'react-router-dom'


function HomePage ({isDark, setIsDark}){

    

    return(
        <>
            <div className={isDark ? "dark-theme" : "light-theme"}>
                
                <div className="app">
                
                <h1>React Learning - Lesson 1</h1>
                <p>Ready to build your first component!</p>
                <div className="greeting-container">
                    <Greeting name="John" age={25}/>
                    <Greeting name="James" age={23}/>
                    <Greeting name="Charlie" age={22}/>
                    <Greeting name="Ofek" age={25}/>
                    <Greeting name="Sharon" age={23}/>
                    <Greeting name="Joseph"/>
                </div>

                <div className="card-container">
                    <Card>
                    <h3>React</h3>
                    <p>A javasript library for building user interfaces</p>
                    <img src="https://via.placeholder.com/300x200/61dafb/ffffff?text=React" alt="react photo"></img>
                    </Card>

                    <Card>
                    <h3>Javascript</h3>
                    <p>The programming language of the web</p>
                    <img src="https://via.placeholder.com/300x200/f7df1e/333333?text=JavaScript" alt="JS photo"></img>
                    </Card>
                
                    <Card>
                    <h3>CSS</h3>
                    <p>Style and design your web pages</p>
                    <img src="https://via.placeholder.com/300x200/264de4/ffffff?text=CSS" alt="css photo"></img>
                    </Card>

                    
                </div>
                <Counter/>
                <div className="lists-container">
                    <div className="todo">
                    <TodoList/>
                    </div>
                    <div className="userlist-container">
                    <UserList/>
                    </div>
                </div>
        
                </div>
            </div>
            
        </>   
    )
}

export default HomePage