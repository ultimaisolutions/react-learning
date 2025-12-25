# 🚀 React Learning Journey - Fundamentals Deep Dive

**Your Goal**: Master React fundamentals through hands-on practice
**Pace**: Moderate (4 lessons)
**Learning Style**: Build real components and applications. The user wants to build everything by himself, my job is to teach and explain and not do by myself.

---

## 📊 Overall Progress

- [x] Lesson 1: Components & JSX Fundamentals ✅ COMPLETED
- [ ] Lesson 2: State & Interactivity
- [ ] Lesson 3: Side Effects & Data Fetching
- [ ] Lesson 4: Advanced Patterns & Best Practices

---

# Lesson 1: Components & JSX Fundamentals

## 🎯 Learning Objectives

By the end of this lesson, you'll understand:
- What functional components are and how they work
- How to write JSX (and how it differs from HTML)
- How to pass data between components using props
- How to compose complex UIs from simple components

---

## 📚 Core Concepts

### What is a Component?

Think of components as **reusable building blocks** for your UI. Just like LEGO pieces, you combine small components to build complex interfaces.

```jsx
// A simple component
function Welcome() {
  return <h1>Hello, React!</h1>;
}
```

### JSX: JavaScript + XML

JSX looks like HTML but it's actually JavaScript. Key differences:
- Use `className` instead of `class`
- Use `htmlFor` instead of `for`
- Attributes are camelCase: `onClick`, `onChange`
- JavaScript expressions go in curly braces: `{variableName}`

```jsx
function Greeting() {
  const name = "Alice";
  return <h1>Hello, {name}!</h1>; // Outputs: Hello, Alice!
}
```

### Props: Passing Data to Components

Props are like **function arguments** for components. They let you pass data from parent to child.

```jsx
// Component that receives props
function Greeting(props) {
  return <h1>Hello, {props.name}!</h1>;
}

// Using the component
<Greeting name="Alice" />
```

**ES6 Tip - Destructuring:**
```jsx
// Instead of props.name, props.age
function Greeting({ name, age }) {
  return <p>Hello, {name}! You are {age} years old.</p>;
}
```

---

## 💻 Exercises

### Exercise 1.1: Create a Greeting Component
**Status**: [ ] Not Started | [ ] In Progress | [ ] Completed

**File**: `src/components/Greeting.jsx`

**Task**: Create a component that displays a personalized greeting.

**Requirements**:
- Accept `name` and `age` as props
- Use destructuring for props
- Display: "Hello, [name]! You are [age] years old."
- Import and use it in App.jsx

**Code Template**:
```jsx
function Greeting({ name, age }) {
  return (
    <div>
      {/* Your code here */}
    </div>
  );
}

export default Greeting;
```

**Expected Result**: When you use `<Greeting name="John" age={25} />`, it should display: "Hello, John! You are 25 years old."

**Try it yourself**:
- [ ] Create the Greeting component
- [ ] Use it in App.jsx with different names and ages
- [ ] What happens if you don't pass the age prop?

---

### Exercise 1.2: Build a Reusable Card Component
**Status**: [ ] Not Started | [ ] In Progress | [ ] Completed

**File**: `src/components/Card.jsx`

**Task**: Create a reusable card component for displaying information.

**Requirements**:
- Accept props: `title`, `description`, `imageUrl`
- Style it with CSS (create Card.css)
- Use it multiple times in App.jsx with different data

**Code Template**:
```jsx
import './Card.css';

function Card({ title, description, imageUrl }) {
  return (
    <div className="card">
      {/* Your code here */}
    </div>
  );
}

export default Card;
```

**CSS Template** (`src/components/Card.css`):
```css
.card {
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 20px;
  margin: 10px;
  max-width: 300px;
}

.card img {
  width: 100%;
  border-radius: 4px;
}
```

**Try it yourself**:
- [ ] Create the Card component
- [ ] Add styling to make it look good
- [ ] Create 3 different cards in App.jsx
- [ ] Experiment: What if imageUrl is optional?

---

### Exercise 1.3: Component Composition & Children Prop
**Status**: [ ] Not Started | [ ] In Progress | [ ] Completed

**File**: `src/components/UserProfile.jsx` and modify `src/components/Card.jsx`

**Task**: Learn about the special `children` prop and component composition.

**Part A**: Modify Card to accept children
```jsx
function Card({ title, children }) {
  return (
    <div className="card">
      <h2>{title}</h2>
      <div className="card-content">
        {children}  {/* This is where child elements will appear */}
      </div>
    </div>
  );
}
```

**Part B**: Create UserProfile that uses Card
```jsx
function UserProfile({ name, bio, skills }) {
  return (
    <Card title={name}>
      <p>{bio}</p>
      <h3>Skills:</h3>
      <ul>
        {skills.map((skill, index) => (
          <li key={index}>{skill}</li>
        ))}
      </ul>
    </Card>
  );
}

export default UserProfile;
```

**ES6 Tip - map():**
```jsx
// map() transforms each item in an array
const numbers = [1, 2, 3];
const doubled = numbers.map(num => num * 2); // [2, 4, 6]

// In JSX, map() creates multiple elements
const items = ['Apple', 'Banana'];
const list = items.map(item => <li>{item}</li>);
```

**Try it yourself**:
- [ ] Modify Card to accept children
- [ ] Create UserProfile component
- [ ] Use UserProfile in App.jsx
- [ ] Challenge: Create a ProfileGallery component that displays multiple UserProfiles

---

## 🔑 Key Takeaways - Lesson 1

- ✅ Components are functions that return JSX
- ✅ Props pass data from parent to child (one-way flow)
- ✅ JSX uses curly braces `{}` for JavaScript expressions
- ✅ `children` is a special prop for nested content
- ✅ Always destructure props for cleaner code
- ✅ Components should be reusable and focused on one thing

**Common Gotchas**:
- ❌ Don't modify props (they're read-only)
- ❌ Component names must start with capital letter: `<Card />` not `<card />`
- ❌ Always add `key` prop when using `map()` to render lists

---

# Lesson 2: State & Interactivity

## 🎯 Learning Objectives

By the end of this lesson, you'll understand:
- How to add interactive state with `useState`
- How to handle user events (clicks, input changes, form submissions)
- How to update state immutably
- How to lift state up to share between components

---

## 📚 Core Concepts

### What is State?

**State** is data that changes over time. When state changes, React re-renders the component.

```jsx
import { useState } from 'react';

function Counter() {
  // useState returns [currentValue, functionToUpdateIt]
  const [count, setCount] = useState(0); // 0 is the initial value

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  );
}
```

**ES6 Tip - Array Destructuring:**
```jsx
// useState uses array destructuring
const [count, setCount] = useState(0);

// This is the same as:
const stateArray = useState(0);
const count = stateArray[0];
const setCount = stateArray[1];
```

### Event Handling

React events are similar to HTML events but use camelCase:

```jsx
// HTML: onclick="handleClick()"
// React: onClick={handleClick}

function Button() {
  const handleClick = () => {
    console.log('Button clicked!');
  };

  return <button onClick={handleClick}>Click me</button>;
}
```

### Immutable State Updates

**NEVER** mutate state directly. Always create a new copy.

```jsx
// ❌ WRONG - mutating state
const [items, setItems] = useState([1, 2, 3]);
items.push(4); // Don't do this!

// ✅ CORRECT - create new array
setItems([...items, 4]); // Spread operator creates a copy

// ✅ CORRECT - for objects
const [user, setUser] = useState({ name: 'Alice', age: 25 });
setUser({ ...user, age: 26 }); // Update age, keep name
```

**ES6 Tip - Spread Operator:**
```jsx
// Arrays
const arr1 = [1, 2, 3];
const arr2 = [...arr1, 4, 5]; // [1, 2, 3, 4, 5]

// Objects
const obj1 = { name: 'Alice', age: 25 };
const obj2 = { ...obj1, age: 26 }; // { name: 'Alice', age: 26 }
```

---

## 💻 Exercises

### Exercise 2.1: Interactive Counter with Features
**Status**: [ ] Not Started | [ ] In Progress | [ ] Completed

**File**: `src/components/Counter.jsx`

**Task**: Build a counter with multiple features.

**Requirements**:
- Increment and decrement buttons
- Reset button
- Step input (increment/decrement by custom amount)
- Disable decrement when count is 0
- Show different messages based on count value

**Code Template**:
```jsx
import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);
  const [step, setStep] = useState(1);

  const increment = () => {
    // Your code
  };

  const decrement = () => {
    // Your code
  };

  const reset = () => {
    // Your code
  };

  return (
    <div>
      <h2>Counter: {count}</h2>

      {/* Conditional rendering based on count */}
      {count === 0 && <p>Start counting!</p>}
      {count > 10 && <p>Wow, that's high!</p>}

      <div>
        <button onClick={decrement} disabled={count === 0}>
          - {step}
        </button>
        <button onClick={reset}>Reset</button>
        <button onClick={increment}>+ {step}</button>
      </div>

      <div>
        <label>
          Step:
          <input
            type="number"
            value={step}
            onChange={(e) => setStep(Number(e.target.value))}
          />
        </label>
      </div>
    </div>
  );
}

export default Counter;
```

**Try it yourself**:
- [ ] Implement increment, decrement, reset functions
- [ ] Test the step input
- [ ] Add more conditional messages
- [ ] Challenge: Add a "double" button that multiplies count by 2

---

### Exercise 2.2: Todo List Application
**Status**: [ ] Not Started | [ ] In Progress | [ ] Completed

**Files**:
- `src/components/TodoList.jsx` (main component)
- `src/components/TodoItem.jsx` (individual todo)
- `src/components/TodoForm.jsx` (input form)

**Task**: Build a complete todo list with add, toggle, delete, and filter features.

**Requirements**:
1. Add new todos with a form
2. Mark todos as complete/incomplete
3. Delete todos
4. Display todo count (total, active, completed)
5. Filter: Show all / active / completed

**TodoList.jsx Template**:
```jsx
import { useState } from 'react';
import TodoForm from './TodoForm';
import TodoItem from './TodoItem';

function TodoList() {
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState('all'); // 'all' | 'active' | 'completed'

  const addTodo = (text) => {
    const newTodo = {
      id: Date.now(),
      text: text,
      completed: false
    };
    setTodos([...todos, newTodo]);
  };

  const toggleTodo = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const getFilteredTodos = () => {
    if (filter === 'active') return todos.filter(t => !t.completed);
    if (filter === 'completed') return todos.filter(t => t.completed);
    return todos;
  };

  const filteredTodos = getFilteredTodos();
  const activeCount = todos.filter(t => !t.completed).length;

  return (
    <div className="todo-list">
      <h2>My Todo List</h2>

      <TodoForm onSubmit={addTodo} />

      <div className="todo-stats">
        <p>{activeCount} active, {todos.length - activeCount} completed</p>
      </div>

      <div className="filters">
        <button onClick={() => setFilter('all')}>All</button>
        <button onClick={() => setFilter('active')}>Active</button>
        <button onClick={() => setFilter('completed')}>Completed</button>
      </div>

      <div className="todos">
        {filteredTodos.map(todo => (
          <TodoItem
            key={todo.id}
            todo={todo}
            onToggle={() => toggleTodo(todo.id)}
            onDelete={() => deleteTodo(todo.id)}
          />
        ))}
      </div>
    </div>
  );
}

export default TodoList;
```

**TodoForm.jsx Template**:
```jsx
import { useState } from 'react';

function TodoForm({ onSubmit }) {
  const [input, setInput] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (input.trim()) {
      onSubmit(input);
      setInput('');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="What needs to be done?"
      />
      <button type="submit">Add</button>
    </form>
  );
}

export default TodoForm;
```

**TodoItem.jsx Template**:
```jsx
function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <div className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={onToggle}
      />
      <span>{todo.text}</span>
      <button onClick={onDelete}>Delete</button>
    </div>
  );
}

export default TodoItem;
```

**ES6 Tips**:
```jsx
// filter() - creates new array with items that pass test
[1, 2, 3, 4].filter(num => num > 2); // [3, 4]

// map() - transforms each item
[1, 2, 3].map(num => num * 2); // [2, 4, 6]

// Template literals
const name = 'Alice';
const greeting = `Hello, ${name}!`; // "Hello, Alice!"
```

**Try it yourself**:
- [ ] Implement all three components
- [ ] Test adding, toggling, and deleting todos
- [ ] Test all filter options
- [ ] Challenge: Add edit functionality
- [ ] Challenge: Persist todos to localStorage

---

### Exercise 2.3: Theme Switcher
**Status**: [ ] Not Started | [ ] In Progress | [ ] Completed

**File**: `src/components/ThemeToggle.jsx`

**Task**: Create a theme switcher that toggles between light and dark mode.

**Requirements**:
- Toggle button to switch themes
- Apply theme class to document body or app container
- Store current theme in state

**Code Template**:
```jsx
import { useState } from 'react';
import './ThemeToggle.css';

function ThemeToggle() {
  const [isDark, setIsDark] = useState(false);

  const toggleTheme = () => {
    setIsDark(!isDark);
    // Apply theme to body or root element
    document.body.className = isDark ? 'light-theme' : 'dark-theme';
  };

  return (
    <div className={isDark ? 'dark-theme' : 'light-theme'}>
      <button onClick={toggleTheme}>
        Switch to {isDark ? 'Light' : 'Dark'} Mode
      </button>

      <div className="content">
        <h2>Current Theme: {isDark ? 'Dark' : 'Light'}</h2>
        <p>This content changes color based on the theme.</p>
      </div>
    </div>
  );
}

export default ThemeToggle;
```

**CSS Template** (`src/components/ThemeToggle.css`):
```css
.light-theme {
  background-color: white;
  color: black;
}

.dark-theme {
  background-color: #1a1a1a;
  color: white;
}
```

**Try it yourself**:
- [ ] Create the ThemeToggle component
- [ ] Add CSS for both themes
- [ ] Test the toggle functionality
- [ ] Challenge: Use an icon (🌙/☀️) instead of text

---

## 🔑 Key Takeaways - Lesson 2

- ✅ `useState` creates state: `const [value, setValue] = useState(initial)`
- ✅ State changes trigger re-renders
- ✅ Never mutate state - always create new copies
- ✅ Event handlers use camelCase: `onClick`, `onChange`
- ✅ Controlled components: input value comes from state
- ✅ Lift state up to share between components

**Common Gotchas**:
- ❌ State updates are asynchronous (don't rely on immediate value)
- ❌ Don't call hooks inside conditions or loops
- ❌ Don't mutate objects/arrays in state

---

# Lesson 3: Side Effects & Data Fetching

## 🎯 Learning Objectives

By the end of this lesson, you'll understand:
- What side effects are and when to use `useEffect`
- How to fetch data from APIs
- How to handle loading and error states
- How to clean up effects to prevent memory leaks

---

## 📚 Core Concepts

### What are Side Effects?

Side effects are operations that affect things outside the component:
- Fetching data from an API
- Setting up subscriptions
- Manually changing the DOM
- Setting timers

### The useEffect Hook

`useEffect` runs code after the component renders.

```jsx
import { useEffect, useState } from 'react';

function Example() {
  const [count, setCount] = useState(0);

  // Runs after every render
  useEffect(() => {
    document.title = `Count: ${count}`;
  });

  return <button onClick={() => setCount(count + 1)}>Click: {count}</button>;
}
```

### Dependency Array

Control when the effect runs:

```jsx
// Run after EVERY render
useEffect(() => {
  console.log('Runs every render');
});

// Run ONCE on mount (empty array)
useEffect(() => {
  console.log('Runs once on mount');
}, []);

// Run when 'count' changes
useEffect(() => {
  console.log('Count changed:', count);
}, [count]);
```

### Cleanup Functions

Prevent memory leaks by cleaning up:

```jsx
useEffect(() => {
  // Setup
  const timer = setInterval(() => {
    console.log('Tick');
  }, 1000);

  // Cleanup (runs when component unmounts or before re-running effect)
  return () => {
    clearInterval(timer);
  };
}, []);
```

### Fetching Data

**ES6 Tip - Async/Await:**
```jsx
// Old way with promises
fetch(url)
  .then(response => response.json())
  .then(data => console.log(data));

// Modern way with async/await
async function fetchData() {
  const response = await fetch(url);
  const data = await response.json();
  console.log(data);
}
```

**Fetching in useEffect:**
```jsx
useEffect(() => {
  async function fetchData() {
    const response = await fetch('https://api.example.com/data');
    const data = await response.json();
    setData(data);
  }

  fetchData();
}, []); // Run once on mount
```

---

## 💻 Exercises

### Exercise 3.1: Document Title Updater
**Status**: [ ] Not Started | [ ] In Progress | [ ] Completed

**File**: Modify `src/App.jsx` (or any component with state)

**Task**: Use `useEffect` to update the browser tab title based on state.

**Example with Counter:**
```jsx
import { useState, useEffect } from 'react';

function Counter() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    document.title = `Count: ${count}`;
  }, [count]); // Only re-run when count changes

  return (
    <div>
      <h1>Count: {count}</h1>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  );
}
```

**Example with Todo List:**
```jsx
useEffect(() => {
  const activeCount = todos.filter(t => !t.completed).length;
  document.title = `${activeCount} tasks remaining`;
}, [todos]); // Re-run when todos array changes
```

**Try it yourself**:
- [ ] Add useEffect to update document.title
- [ ] Test that title changes when state updates
- [ ] What happens if you forget the dependency array?
- [ ] Challenge: Reset title when component unmounts

---

### Exercise 3.2: Fetch and Display User Data
**Status**: [ ] Not Started | [ ] In Progress | [ ] Completed

**File**: `src/components/UserList.jsx`

**Task**: Fetch users from an API and display them with proper loading and error handling.

**API**: `https://jsonplaceholder.typicode.com/users`

**Code Template**:
```jsx
import { useState, useEffect } from 'react';
import './UserList.css';

function UserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchUsers() {
      try {
        setLoading(true);
        const response = await fetch('https://jsonplaceholder.typicode.com/users');

        if (!response.ok) {
          throw new Error('Failed to fetch users');
        }

        const data = await response.json();
        setUsers(data);
        setError(null);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchUsers();
  }, []); // Empty array = run once on mount

  if (loading) return <div>Loading users...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div className="user-list">
      <h2>User List ({users.length})</h2>
      <div className="user-grid">
        {users.map(user => (
          <div key={user.id} className="user-card">
            <h3>{user.name}</h3>
            <p>@{user.username}</p>
            <p>{user.email}</p>
            <p>{user.company.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default UserList;
```

**CSS Template** (`src/components/UserList.css`):
```css
.user-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 20px;
  padding: 20px;
}

.user-card {
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 15px;
  background: white;
}

.user-card h3 {
  margin: 0 0 10px 0;
}

.user-card p {
  margin: 5px 0;
  color: #666;
}
```

**Try it yourself**:
- [ ] Implement the UserList component
- [ ] Test loading state (use slow 3G in DevTools)
- [ ] Test error state (try invalid URL)
- [ ] Challenge: Add a "Refresh" button to re-fetch data
- [ ] Challenge: Fetch posts for each user on click

---

### Exercise 3.3: Search Filter with Debounce
**Status**: [ ] Not Started | [ ] In Progress | [ ] Completed

**File**: `src/components/SearchUsers.jsx`

**Task**: Add search functionality with debouncing (delay search until user stops typing).

**Why Debounce?** Without it, we'd search on every keystroke, causing too many API calls or re-renders.

**Code Template**:
```jsx
import { useState, useEffect } from 'react';

function SearchUsers() {
  const [users, setUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');

  // Debounce: Update debouncedSearch 500ms after user stops typing
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchTerm);
    }, 500);

    // Cleanup: cancel previous timer
    return () => clearTimeout(timer);
  }, [searchTerm]); // Run when searchTerm changes

  // Fetch users when debouncedSearch changes
  useEffect(() => {
    if (!debouncedSearch) {
      setUsers([]);
      return;
    }

    async function searchUsers() {
      const response = await fetch('https://jsonplaceholder.typicode.com/users');
      const data = await response.json();

      // Filter users by name
      const filtered = data.filter(user =>
        user.name.toLowerCase().includes(debouncedSearch.toLowerCase())
      );

      setUsers(filtered);
    }

    searchUsers();
  }, [debouncedSearch]); // Run when debounced search changes

  return (
    <div>
      <h2>Search Users</h2>
      <input
        type="text"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        placeholder="Search by name..."
      />

      {searchTerm && (
        <p>Searching for: "{debouncedSearch}"</p>
      )}

      <div>
        {users.map(user => (
          <div key={user.id}>
            {user.name} - {user.email}
          </div>
        ))}
      </div>
    </div>
  );
}

export default SearchUsers;
```

**How Debouncing Works:**
1. User types "J" → timer starts (500ms)
2. User types "Jo" → previous timer cancelled, new timer starts
3. User types "John" → previous timer cancelled, new timer starts
4. User stops typing → after 500ms, debouncedSearch updates to "John"
5. Effect triggers search with "John"

**Try it yourself**:
- [ ] Implement SearchUsers component
- [ ] Test that search waits 500ms after typing stops
- [ ] Add console.log to see debounce in action
- [ ] Challenge: Add loading state during search
- [ ] Challenge: Make debounce delay configurable

---

## 🔑 Key Takeaways - Lesson 3

- ✅ `useEffect` runs after render (not during)
- ✅ Empty dependency array `[]` = run once on mount
- ✅ Dependencies in array = run when those values change
- ✅ Return cleanup function to prevent memory leaks
- ✅ Can't use async directly in useEffect, create async function inside
- ✅ Always handle loading and error states when fetching

**Common Gotchas**:
- ❌ Infinite loops (effect updates state, which triggers effect again)
- ❌ Forgetting dependency array (effect runs every render)
- ❌ Not cleaning up timers/subscriptions
- ❌ Trying to use async directly: `useEffect(async () => {})` ← Wrong!

---

# Lesson 4: Advanced Patterns & Best Practices

## 🎯 Learning Objectives

By the end of this lesson, you'll understand:
- How to create custom hooks for reusable logic
- When and how to use `useRef`
- How to share global state with Context API
- Component composition patterns
- Performance optimization basics

---

## 📚 Core Concepts

### Custom Hooks

Custom hooks let you extract component logic into reusable functions.

**Rules:**
- Must start with "use" (e.g., `useFetch`, `useLocalStorage`)
- Can use other hooks inside
- Return whatever you want (values, functions, objects)

```jsx
// Custom hook
function useCounter(initialValue = 0) {
  const [count, setCount] = useState(initialValue);

  const increment = () => setCount(c => c + 1);
  const decrement = () => setCount(c => c - 1);
  const reset = () => setCount(initialValue);

  return { count, increment, decrement, reset };
}

// Usage
function MyComponent() {
  const { count, increment, decrement, reset } = useCounter(10);

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={increment}>+</button>
      <button onClick={decrement}>-</button>
      <button onClick={reset}>Reset</button>
    </div>
  );
}
```

### useRef Hook

`useRef` creates a mutable reference that persists across renders.

**Use cases:**
1. **Accessing DOM elements directly**
2. **Storing values that don't trigger re-renders**

```jsx
import { useRef, useEffect } from 'react';

function FocusInput() {
  const inputRef = useRef(null);

  useEffect(() => {
    // Focus input on mount
    inputRef.current.focus();
  }, []);

  return <input ref={inputRef} type="text" />;
}
```

**Ref vs State:**
- State: Value changes trigger re-render
- Ref: Value changes don't trigger re-render

```jsx
const [count, setCount] = useState(0); // Re-renders on change
const countRef = useRef(0); // Doesn't re-render on change
```

### Context API

Context lets you share values through the component tree without passing props manually at every level.

**When to use:**
- Theme (light/dark mode)
- User authentication
- Language/localization
- Shopping cart

**Creating Context:**
```jsx
import { createContext, useContext, useState } from 'react';

// 1. Create context
const ThemeContext = createContext();

// 2. Create provider component
export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('light');

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

// 3. Create custom hook for using context
export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
}
```

**Using Context:**
```jsx
// In App.jsx
import { ThemeProvider } from './context/ThemeContext';

function App() {
  return (
    <ThemeProvider>
      <MyComponent />
    </ThemeProvider>
  );
}

// In any nested component
import { useTheme } from './context/ThemeContext';

function MyComponent() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className={theme}>
      <button onClick={toggleTheme}>Toggle Theme</button>
    </div>
  );
}
```

---

## 💻 Exercises

### Exercise 4.1: Build a Custom useFetch Hook
**Status**: [ ] Not Started | [ ] In Progress | [ ] Completed

**File**: `src/hooks/useFetch.js`

**Task**: Extract data fetching logic into a reusable custom hook.

**Code Template**:
```jsx
import { useState, useEffect } from 'react';

function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!url) return;

    async function fetchData() {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch(url);

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const result = await response.json();
        setData(result);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, [url]);

  return { data, loading, error };
}

export default useFetch;
```

**Usage Example:**
```jsx
import useFetch from './hooks/useFetch';

function UserList() {
  const { data: users, loading, error } = useFetch(
    'https://jsonplaceholder.typicode.com/users'
  );

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <ul>
      {users.map(user => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
}
```

**Try it yourself**:
- [ ] Create the useFetch custom hook
- [ ] Use it in UserList component
- [ ] Use it to fetch posts: `https://jsonplaceholder.typicode.com/posts`
- [ ] Challenge: Add a `refetch` function to the hook
- [ ] Challenge: Add support for POST requests

---

### Exercise 4.2: Focus Management with useRef
**Status**: [ ] Not Started | [ ] In Progress | [ ] Completed

**File**: `src/components/FocusInput.jsx`

**Task**: Learn when to use refs vs state for DOM manipulation.

**Code Template**:
```jsx
import { useRef, useState } from 'react';

function FocusInput() {
  const inputRef = useRef(null);
  const [value, setValue] = useState('');
  const renderCount = useRef(0);

  // This ref increments but doesn't cause re-renders
  renderCount.current += 1;

  const handleClearAndFocus = () => {
    setValue('');
    inputRef.current.focus();
  };

  return (
    <div>
      <h3>Focus Management Demo</h3>
      <p>Component rendered {renderCount.current} times</p>

      <input
        ref={inputRef}
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Type something..."
      />

      <button onClick={handleClearAndFocus}>
        Clear and Focus
      </button>

      <p>Current value: {value}</p>
    </div>
  );
}

export default FocusInput;
```

**More useRef Examples:**
```jsx
// Store previous value
function UsePrevious(value) {
  const prevRef = useRef();

  useEffect(() => {
    prevRef.current = value;
  }, [value]);

  return prevRef.current;
}

// Store timer ID
function Timer() {
  const timerRef = useRef(null);

  const startTimer = () => {
    timerRef.current = setInterval(() => {
      console.log('Tick');
    }, 1000);
  };

  const stopTimer = () => {
    clearInterval(timerRef.current);
  };

  return (
    <div>
      <button onClick={startTimer}>Start</button>
      <button onClick={stopTimer}>Stop</button>
    </div>
  );
}
```

**Try it yourself**:
- [ ] Implement FocusInput component
- [ ] Test clear and focus functionality
- [ ] Notice how renderCount updates without re-rendering
- [ ] Challenge: Create an auto-focus form component
- [ ] Challenge: Build a stopwatch using useRef for timer ID

---

### Exercise 4.3: Theme Context
**Status**: [ ] Not Started | [ ] In Progress | [ ] Completed

**Files**:
- `src/context/ThemeContext.jsx`
- Update multiple components to use context

**Task**: Create a theme context to share theme state across the app without prop drilling.

**ThemeContext.jsx:**
```jsx
import { createContext, useContext, useState } from 'react';

const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('light');

  const toggleTheme = () => {
    setTheme(prevTheme => prevTheme === 'light' ? 'dark' : 'light');
  };

  const value = {
    theme,
    toggleTheme,
    isDark: theme === 'dark'
  };

  return (
    <ThemeContext.Provider value={value}>
      <div className={`app ${theme}-theme`}>
        {children}
      </div>
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
```

**Update App.jsx:**
```jsx
import { ThemeProvider } from './context/ThemeContext';
import Header from './components/Header';
import Content from './components/Content';

function App() {
  return (
    <ThemeProvider>
      <Header />
      <Content />
    </ThemeProvider>
  );
}

export default App;
```

**Header.jsx (uses theme context):**
```jsx
import { useTheme } from '../context/ThemeContext';

function Header() {
  const { theme, toggleTheme, isDark } = useTheme();

  return (
    <header>
      <h1>My App</h1>
      <button onClick={toggleTheme}>
        {isDark ? '☀️' : '🌙'} Switch to {isDark ? 'Light' : 'Dark'} Mode
      </button>
      <p>Current theme: {theme}</p>
    </header>
  );
}

export default Header;
```

**Add CSS for themes:**
```css
.light-theme {
  background-color: white;
  color: black;
}

.dark-theme {
  background-color: #1a1a1a;
  color: white;
}
```

**Try it yourself**:
- [ ] Create ThemeContext
- [ ] Wrap App in ThemeProvider
- [ ] Use useTheme in multiple components
- [ ] Notice: no prop drilling needed!
- [ ] Challenge: Add more theme options (blue, green, etc.)
- [ ] Challenge: Persist theme to localStorage

---

### Exercise 4.4: Build a Mini Project (Capstone)
**Status**: [ ] Not Started | [ ] In Progress | [ ] Completed

**Task**: Combine everything you've learned to build a complete application.

**Option 1: Recipe Finder App**
- Search recipes by keyword
- Display recipe cards with images
- Add recipes to favorites
- Filter: all / favorites
- Use Context for favorites state
- Use custom useFetch hook
- Handle loading and error states

**Option 2: Movie Search App**
- Search movies using OMDB API: `http://www.omdbapi.com/`
- Display movie posters, title, year, rating
- Add movies to watchlist
- Filter by genre
- Use Context for watchlist
- Use custom useFetch hook

**Required Features:**
- [ ] Multiple components (Header, SearchBar, ItemList, ItemCard)
- [ ] State management with useState
- [ ] API fetching with useEffect or custom hook
- [ ] Context for global state (favorites/watchlist)
- [ ] Loading and error states
- [ ] Responsive design

**Architecture Example:**
```
src/
├── components/
│   ├── Header.jsx
│   ├── SearchBar.jsx
│   ├── ItemList.jsx
│   └── ItemCard.jsx
├── context/
│   └── FavoritesContext.jsx
├── hooks/
│   └── useFetch.js
└── App.jsx
```

**Try it yourself**:
- [ ] Plan your component structure
- [ ] Create context for global state
- [ ] Build search functionality
- [ ] Add favorites/watchlist feature
- [ ] Style your app
- [ ] Challenge: Add pagination
- [ ] Challenge: Add sorting options

---

## 🔑 Key Takeaways - Lesson 4

- ✅ Custom hooks extract reusable logic (must start with "use")
- ✅ useRef for DOM access and non-rendering values
- ✅ Context API prevents prop drilling for global state
- ✅ Composition over prop drilling
- ✅ Keep components focused and reusable

**Common Gotchas**:
- ❌ Don't overuse Context (causes re-renders of all consumers)
- ❌ useRef doesn't trigger re-renders (use state for values that should)
- ❌ Custom hooks must follow hooks rules (no conditionals, loops)

---

## 🎓 You've Completed the React Fundamentals Course!

### What You've Learned:

✅ **Lesson 1**: Components, JSX, Props, Composition
✅ **Lesson 2**: State, Events, Forms, Lifting State Up
✅ **Lesson 3**: useEffect, Data Fetching, Side Effects, Cleanup
✅ **Lesson 4**: Custom Hooks, useRef, Context API, Best Practices

### Next Steps:

1. **Build Projects**: The best way to solidify knowledge is building real apps
2. **Learn React Router**: For multi-page applications
3. **Explore State Management**: Redux, Zustand, or Jotai for complex apps
4. **TypeScript + React**: Add type safety to your React apps
5. **Testing**: Learn React Testing Library
6. **Performance**: React.memo, useMemo, useCallback
7. **Frameworks**: Next.js (React framework with SSR, routing, etc.)

### Resources:

- [React Official Docs](https://react.dev/) - Best resource for learning
- [React Dev Tools](https://react.dev/learn/react-developer-tools) - Browser extension for debugging
- [JavaScript.info](https://javascript.info/) - Deep dive into JavaScript
- [MDN Web Docs](https://developer.mozilla.org/) - Web APIs and browser features

---

**Congratulations on completing this course! Keep building and learning!** 🎉
