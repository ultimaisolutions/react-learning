import './App.css'
import Greeting from './components/Greetings'
import Card from './components/Card'
import Navbar from './components/Navbar'
import Counter from './components/Counter'
import TodoList from './components/TodoList'
import ThemeToggle from './components/ThemeToggle'
import { useState } from 'react'
import UserList from './components/UserList'
import { Routes, Route, Link } from 'react-router-dom'
import ExercisePage from './pages/ExercisePage'
import HomePage from './pages/HomePage'

function App() {
  
  const [isDark, setIsDark] = useState(false)
  
  return (
    <>
      {/* Navigation */}
      
      <nav className="nav">
        <Link to="/">Home</Link>
        <Link to="/exercises">Exercises</Link>
        <ThemeToggle isDark={isDark} setIsDark={setIsDark} />
      </nav>

      {/* Route definitions */}
      <Routes>
        <Route path="/" element={<HomePage isDark={isDark} setIsDark={setIsDark} />}/>
        <Route path="/exercises" element={<ExercisePage/>}/>
      </Routes>
    </>  
  )
}

export default App
