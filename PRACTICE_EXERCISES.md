# 🎯 Practice Exercises: Data Flow & Filtering

**Your Goal**: Master parent-child communication and filtering through hands-on practice
**Structure**: 4 parts, increasing difficulty within each

---

## Part 1: Props Down (Parent → Child)

Understanding how data flows DOWN from parent to child.

### Mental Model 🧠

Think of props like **function arguments**. When you call a function, you pass data IN:

```jsx
// Regular function
function greet(name) {
  return `Hello, ${name}!`;
}
greet("Alice"); // You pass "Alice" IN

// React component (same idea!)
function Greeting({ name }) {
  return <h1>Hello, {name}!</h1>;
}
<Greeting name="Alice" /> // You pass "Alice" IN via props
```

---

### Exercise 1.1: Display a Product (Very Easy) - COMPLETED
**File**: `src/exercises/Product.jsx`

**Task**: Create a component that displays product information passed from a parent.

**Parent (App.jsx) will use it like this:**
```jsx
<Product
  name="Laptop"
  price={999}
  inStock={true}
/>
```

**Your task - create Product.jsx:**
```jsx
function Product({ name, price, inStock }) {
  return (
    <div className="product">
      {/* Display the name in an h3 */}
      {/* Display the price formatted as $999 */}
      {/* Display "In Stock" or "Out of Stock" based on inStock */}
    </div>
  );
}

export default Product;
```

**Success criteria:**
- [ ] Product displays the name
- [ ] Price shows with $ symbol
- [ ] Stock status shows correctly for both true and false

---

### Exercise 1.2: Temperature Display (Easy) - COMPLETED
**File**: `src/exercises/Temperature.jsx`

**Task**: Create a component that receives a temperature and unit, and displays it with color coding.

**Parent will use it like this:**
```jsx
<Temperature value={72} unit="F" />
<Temperature value={-5} unit="C" />
<Temperature value={100} unit="C" />
```

**Your task:**
```jsx
function Temperature({ value, unit }) {
  // Determine if it's hot, cold, or moderate
  // For Celsius: cold < 10, hot > 30
  // For Fahrenheit: cold < 50, hot > 86

  // Return a div with:
  // - The temperature displayed as "72°F" or "-5°C"
  // - A className of "cold", "moderate", or "hot"
  // - The word "(Cold)", "(Moderate)", or "(Hot)" after the number

  return (
    <div className={/* your logic */}>
      {/* your display */}
    </div>
  );
}

export default Temperature;
```

**Success criteria:**
- [ ] Displays temperature with correct unit symbol (°F or °C)
- [ ] Correctly identifies cold/moderate/hot
- [ ] Has correct className for styling

---

### Exercise 1.3: User Card with Nested Data (Medium) - COMPLETED
**File**: `src/exercises/UserCard.jsx`

**Task**: Handle props that contain nested objects.

**Parent will use it like this:**
```jsx
<UserCard
  user={{
    name: "Alice Smith",
    email: "alice@example.com",
    address: {
      city: "New York",
      country: "USA"
    },
    skills: ["React", "JavaScript", "CSS"]
  }}
/>
```

**Your task:**
```jsx
function UserCard({ user }) {
  // Destructure the nested data
  const { name, email, address, skills } = user;
  const { city, country } = address;

  return (
    <div className="user-card">
      {/* Display name as h2 */}
      {/* Display email */}
      {/* Display location as "City, Country" */}
      {/* Display skills as a list */}
    </div>
  );
}

export default UserCard;
```

**Success criteria:**
- [ ] Correctly destructures nested objects
- [ ] Displays all user information
- [ ] Maps over skills array to create list items

---

## Part 2: Lifting State Up (Child → Parent)

Understanding how data flows UP from child to parent via callback functions.

### Mental Model 🧠

The child CAN'T directly change parent's state. Instead:
1. Parent creates a function that updates its own state
2. Parent passes that function to child as a prop
3. Child CALLS that function when something happens
4. Parent's function runs, updating parent's state

```jsx
// PARENT
function Parent() {
  const [message, setMessage] = useState("");

  // Step 1: Create function that updates MY state
  const handleMessageFromChild = (newMessage) => {
    setMessage(newMessage);
  };

  return (
    <div>
      <p>Message from child: {message}</p>
      {/* Step 2: Pass function to child */}
      <Child onSendMessage={handleMessageFromChild} />
    </div>
  );
}

// CHILD
function Child({ onSendMessage }) {
  // Step 3: Call the function when something happens
  return (
    <button onClick={() => onSendMessage("Hello from child!")}>
      Send Message
    </button>
  );
}
```

---

### Exercise 2.1: Simple Counter Control (Very Easy)
**Files**:
- `src/exercises/CounterDisplay.jsx` (parent)
- `src/exercises/CounterButton.jsx` (child)

**Task**: Child buttons control parent's counter.

**CounterDisplay.jsx (Parent):**
```jsx
import { useState } from 'react';
import CounterButton from './CounterButton';

function CounterDisplay() {
  const [count, setCount] = useState(0);

  // Create functions to pass to children
  const handleIncrement = () => {
    setCount(count + 1);
  };

  const handleDecrement = () => {
    setCount(count - 1);
  };

  return (
    <div>
      <h2>Count: {count}</h2>

      {/* Pass functions to child buttons */}
      <CounterButton label="-" onClick={handleDecrement} />
      <CounterButton label="+" onClick={handleIncrement} />
    </div>
  );
}

export default CounterDisplay;
```

**Your task - create CounterButton.jsx:**
```jsx
function CounterButton({ label, onClick }) {
  // This component receives a function from parent
  // When clicked, it calls that function

  return (
    // Create a button that displays the label
    // and calls onClick when clicked
  );
}

export default CounterButton;
```

**Success criteria:**
- [ ] Clicking + increases count
- [ ] Clicking - decreases count
- [ ] Child doesn't have its own state - it just calls parent's function

---

### Exercise 2.2: Name Input Form (Easy)
**Files**:
- `src/exercises/NameGreeting.jsx` (parent)
- `src/exercises/NameInput.jsx` (child)

**Task**: Child input sends name to parent for display.

**NameGreeting.jsx (Parent):**
```jsx
import { useState } from 'react';
import NameInput from './NameInput';

function NameGreeting() {
  const [name, setName] = useState("");

  // This function will be called by the child
  const handleNameChange = (newName) => {
    setName(newName);
  };

  return (
    <div>
      <h1>Hello, {name || "stranger"}!</h1>

      {/* Child will call handleNameChange when user types */}
      <NameInput onNameChange={handleNameChange} />
    </div>
  );
}

export default NameGreeting;
```

**Your task - create NameInput.jsx:**
```jsx
function NameInput({ onNameChange }) {
  // When the input changes, call onNameChange with the new value

  const handleChange = (e) => {
    // What should you do here?
  };

  return (
    <input
      type="text"
      placeholder="Enter your name"
      onChange={handleChange}
    />
  );
}

export default NameInput;
```

**Success criteria:**
- [ ] Typing in input updates the greeting in parent
- [ ] Parent owns the state, child just reports changes

---

### Exercise 2.3: Color Picker (Medium)
**Files**:
- `src/exercises/ColoredBox.jsx` (parent)
- `src/exercises/ColorButton.jsx` (child)

**Task**: Multiple child buttons change parent's background color.

**ColoredBox.jsx (Parent):**
```jsx
import { useState } from 'react';
import ColorButton from './ColorButton';

function ColoredBox() {
  const [color, setColor] = useState("white");

  const handleColorChange = (newColor) => {
    setColor(newColor);
  };

  const colors = ["red", "blue", "green", "yellow", "purple"];

  return (
    <div style={{ backgroundColor: color, padding: "50px" }}>
      <h2>Current color: {color}</h2>

      <div>
        {colors.map(c => (
          <ColorButton
            key={c}
            color={c}
            onSelect={handleColorChange}
          />
        ))}
      </div>
    </div>
  );
}

export default ColoredBox;
```

**Your task - create ColorButton.jsx:**
```jsx
function ColorButton({ color, onSelect }) {
  // When clicked, call onSelect with this button's color

  return (
    // Create a button that:
    // - Shows the color name as text
    // - Has a background of that color
    // - Calls onSelect(color) when clicked
  );
}

export default ColorButton;
```

**Success criteria:**
- [ ] Each button shows its color
- [ ] Clicking a button changes the parent's background
- [ ] The child doesn't know about other colors - it only knows its own

---

### Exercise 2.4: Shopping Item with Quantity (Medium-Hard)
**Files**:
- `src/exercises/ShoppingItem.jsx` (parent)
- `src/exercises/QuantityControl.jsx` (child)

**Task**: Child controls quantity, parent calculates and displays total.

**ShoppingItem.jsx (Parent):**
```jsx
import { useState } from 'react';
import QuantityControl from './QuantityControl';

function ShoppingItem() {
  const [quantity, setQuantity] = useState(1);
  const pricePerItem = 29.99;

  const handleQuantityChange = (newQuantity) => {
    // Don't allow negative quantities
    if (newQuantity >= 0) {
      setQuantity(newQuantity);
    }
  };

  const total = quantity * pricePerItem;

  return (
    <div className="shopping-item">
      <h3>Premium Widget</h3>
      <p>Price: ${pricePerItem} each</p>

      <QuantityControl
        quantity={quantity}
        onQuantityChange={handleQuantityChange}
      />

      <p><strong>Total: ${total.toFixed(2)}</strong></p>
    </div>
  );
}

export default ShoppingItem;
```

**Your task - create QuantityControl.jsx:**
```jsx
function QuantityControl({ quantity, onQuantityChange }) {
  // This component receives the current quantity AND a function to change it

  const handleDecrement = () => {
    // Call onQuantityChange with quantity - 1
  };

  const handleIncrement = () => {
    // Call onQuantityChange with quantity + 1
  };

  return (
    <div className="quantity-control">
      <button onClick={handleDecrement}>-</button>
      <span>{quantity}</span>
      <button onClick={handleIncrement}>+</button>
    </div>
  );
}

export default QuantityControl;
```

**Key insight**: The child receives BOTH the current value (to display) AND a function (to request changes). This is a very common pattern!

**Success criteria:**
- [ ] Quantity displays correctly
- [ ] + and - buttons work
- [ ] Total updates automatically
- [ ] Quantity can't go below 0

---

## Part 3: Filtering Arrays

Understanding how .filter() works and how to filter dynamically.

### Mental Model 🧠

`.filter()` creates a NEW array containing only items that pass a test:

```jsx
const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// Filter keeps items where the function returns TRUE
const evenNumbers = numbers.filter(num => num % 2 === 0);
// Result: [2, 4, 6, 8, 10]

const bigNumbers = numbers.filter(num => num > 5);
// Result: [6, 7, 8, 9, 10]

// You can chain filter and map
const doubledEvens = numbers
  .filter(num => num % 2 === 0)  // [2, 4, 6, 8, 10]
  .map(num => num * 2);          // [4, 8, 12, 16, 20]
```

**With objects:**
```jsx
const products = [
  { name: "Laptop", price: 999, category: "Electronics" },
  { name: "Shirt", price: 29, category: "Clothing" },
  { name: "Phone", price: 699, category: "Electronics" }
];

// Filter by category
const electronics = products.filter(p => p.category === "Electronics");
// Result: [{ name: "Laptop"... }, { name: "Phone"... }]

// Filter by price
const affordable = products.filter(p => p.price < 100);
// Result: [{ name: "Shirt"... }]
```

---

### Exercise 3.1: Static Filters (Very Easy)
**File**: `src/exercises/NumberFilter.jsx`

**Task**: Display different filtered views of an array.

```jsx
function NumberFilter() {
  const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15];

  // Create filtered arrays (no state needed yet!)
  const evenNumbers = numbers.filter(/* your code */);
  const oddNumbers = numbers.filter(/* your code */);
  const bigNumbers = numbers.filter(/* your code: > 10 */);
  const divisibleBy3 = numbers.filter(/* your code */);

  return (
    <div>
      <h3>All Numbers</h3>
      <p>{numbers.join(", ")}</p>

      <h3>Even Numbers</h3>
      <p>{evenNumbers.join(", ")}</p>

      <h3>Odd Numbers</h3>
      <p>{oddNumbers.join(", ")}</p>

      <h3>Greater than 10</h3>
      <p>{bigNumbers.join(", ")}</p>

      <h3>Divisible by 3</h3>
      <p>{divisibleBy3.join(", ")}</p>
    </div>
  );
}

export default NumberFilter;
```

**Success criteria:**
- [ ] Even numbers: 2, 4, 6, 8, 10, 12, 14
- [ ] Odd numbers: 1, 3, 5, 7, 9, 11, 13, 15
- [ ] Greater than 10: 11, 12, 13, 14, 15
- [ ] Divisible by 3: 3, 6, 9, 12, 15

---

### Exercise 3.2: Filter Objects by Property (Easy)
**File**: `src/exercises/ProductFilter.jsx`

**Task**: Filter an array of product objects.

```jsx
function ProductFilter() {
  const products = [
    { id: 1, name: "Laptop", price: 999, category: "Electronics", inStock: true },
    { id: 2, name: "Shirt", price: 29, category: "Clothing", inStock: true },
    { id: 3, name: "Phone", price: 699, category: "Electronics", inStock: false },
    { id: 4, name: "Pants", price: 59, category: "Clothing", inStock: true },
    { id: 5, name: "Tablet", price: 449, category: "Electronics", inStock: true },
    { id: 6, name: "Jacket", price: 89, category: "Clothing", inStock: false },
  ];

  // Filter by category
  const electronics = products.filter(p => /* category is "Electronics" */);
  const clothing = products.filter(p => /* category is "Clothing" */);

  // Filter by availability
  const available = products.filter(p => /* inStock is true */);
  const unavailable = products.filter(p => /* inStock is false */);

  // Filter by price
  const affordable = products.filter(p => /* price < 100 */);
  const expensive = products.filter(p => /* price >= 500 */);

  // Helper to display products
  const displayProducts = (productList) => (
    <ul>
      {productList.map(p => (
        <li key={p.id}>
          {p.name} - ${p.price} {p.inStock ? "✓" : "✗"}
        </li>
      ))}
    </ul>
  );

  return (
    <div>
      <h2>Product Filters</h2>

      <h3>Electronics ({electronics.length})</h3>
      {displayProducts(electronics)}

      <h3>Clothing ({clothing.length})</h3>
      {displayProducts(clothing)}

      <h3>In Stock ({available.length})</h3>
      {displayProducts(available)}

      <h3>Under $100 ({affordable.length})</h3>
      {displayProducts(affordable)}
    </div>
  );
}

export default ProductFilter;
```

**Success criteria:**
- [ ] Electronics shows 3 items
- [ ] Clothing shows 3 items
- [ ] In Stock shows 4 items
- [ ] Under $100 shows 3 items

---

### Exercise 3.3: Dynamic Filter with Buttons (Medium)
**File**: `src/exercises/TaskFilter.jsx`

**Task**: Switch between different filters using buttons.

```jsx
import { useState } from 'react';

function TaskFilter() {
  const [filter, setFilter] = useState('all'); // 'all', 'completed', 'pending'

  const tasks = [
    { id: 1, text: "Learn React", completed: true },
    { id: 2, text: "Build a project", completed: false },
    { id: 3, text: "Practice filtering", completed: false },
    { id: 4, text: "Understand props", completed: true },
    { id: 5, text: "Master useState", completed: true },
  ];

  // This function returns the filtered array based on current filter
  const getFilteredTasks = () => {
    if (filter === 'completed') {
      return tasks.filter(/* your code */);
    }
    if (filter === 'pending') {
      return tasks.filter(/* your code */);
    }
    return tasks; // 'all' - return everything
  };

  const filteredTasks = getFilteredTasks();

  return (
    <div>
      <h2>Task List</h2>

      {/* Filter buttons */}
      <div>
        <button
          onClick={() => setFilter('all')}
          style={{ fontWeight: filter === 'all' ? 'bold' : 'normal' }}
        >
          All ({tasks.length})
        </button>
        <button
          onClick={() => setFilter('completed')}
          style={{ fontWeight: filter === 'completed' ? 'bold' : 'normal' }}
        >
          Completed ({tasks.filter(t => t.completed).length})
        </button>
        <button
          onClick={() => setFilter('pending')}
          style={{ fontWeight: filter === 'pending' ? 'bold' : 'normal' }}
        >
          Pending ({tasks.filter(t => !t.completed).length})
        </button>
      </div>

      {/* Display filtered tasks */}
      <ul>
        {filteredTasks.map(task => (
          <li key={task.id}>
            {task.completed ? "✓" : "○"} {task.text}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TaskFilter;
```

**Success criteria:**
- [ ] "All" shows all 5 tasks
- [ ] "Completed" shows 3 tasks
- [ ] "Pending" shows 2 tasks
- [ ] Active button is bold
- [ ] Counts in buttons are correct

---

### Exercise 3.4: Search Filter (Medium)
**File**: `src/exercises/FruitSearch.jsx`

**Task**: Filter a list based on user input.

```jsx
import { useState } from 'react';

function FruitSearch() {
  const [searchTerm, setSearchTerm] = useState('');

  const fruits = [
    "Apple", "Apricot", "Banana", "Blackberry", "Blueberry",
    "Cherry", "Coconut", "Grape", "Grapefruit", "Kiwi",
    "Lemon", "Lime", "Mango", "Orange", "Papaya",
    "Peach", "Pear", "Pineapple", "Raspberry", "Strawberry"
  ];

  // Filter fruits that INCLUDE the search term (case-insensitive)
  const filteredFruits = fruits.filter(fruit => {
    // Convert both to lowercase for case-insensitive comparison
    // Use .includes() to check if fruit contains search term
    // Your code here
  });

  return (
    <div>
      <h2>Fruit Search</h2>

      <input
        type="text"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        placeholder="Search fruits..."
      />

      <p>Showing {filteredFruits.length} of {fruits.length} fruits</p>

      <ul>
        {filteredFruits.map(fruit => (
          <li key={fruit}>{fruit}</li>
        ))}
      </ul>
    </div>
  );
}

export default FruitSearch;
```

**Test cases to verify:**
- Empty search: shows all 20 fruits
- "app" → Apple, Pineapple
- "BERRY" → Blackberry, Blueberry, Raspberry, Strawberry (case-insensitive!)
- "xyz" → shows 0 fruits

**Success criteria:**
- [ ] Empty input shows all fruits
- [ ] Typing filters the list in real-time
- [ ] Search is case-insensitive
- [ ] Count updates correctly

---

### Exercise 3.5: Multiple Filter Criteria (Hard)
**File**: `src/exercises/BookFilter.jsx`

**Task**: Apply multiple filters at once.

```jsx
import { useState } from 'react';

function BookFilter() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('all');
  const [showOnlyAvailable, setShowOnlyAvailable] = useState(false);

  const books = [
    { id: 1, title: "The Great Gatsby", author: "F. Scott Fitzgerald", genre: "Fiction", available: true },
    { id: 2, title: "To Kill a Mockingbird", author: "Harper Lee", genre: "Fiction", available: false },
    { id: 3, title: "1984", author: "George Orwell", genre: "Sci-Fi", available: true },
    { id: 4, title: "Pride and Prejudice", author: "Jane Austen", genre: "Romance", available: true },
    { id: 5, title: "The Hobbit", author: "J.R.R. Tolkien", genre: "Fantasy", available: false },
    { id: 6, title: "Dune", author: "Frank Herbert", genre: "Sci-Fi", available: true },
    { id: 7, title: "Jane Eyre", author: "Charlotte Bronte", genre: "Romance", available: true },
    { id: 8, title: "The Lord of the Rings", author: "J.R.R. Tolkien", genre: "Fantasy", available: true },
  ];

  const genres = ['all', 'Fiction', 'Sci-Fi', 'Romance', 'Fantasy'];

  // Apply ALL filters
  const filteredBooks = books.filter(book => {
    // Check search term (in title OR author)
    const matchesSearch = searchTerm === '' ||
      book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      book.author.toLowerCase().includes(searchTerm.toLowerCase());

    // Check genre
    const matchesGenre = /* your code: selectedGenre is 'all' OR matches book.genre */;

    // Check availability
    const matchesAvailability = /* your code: showOnlyAvailable is false OR book.available is true */;

    // Return true only if ALL conditions match
    return matchesSearch && matchesGenre && matchesAvailability;
  });

  return (
    <div>
      <h2>Book Library</h2>

      {/* Search input */}
      <input
        type="text"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        placeholder="Search title or author..."
      />

      {/* Genre dropdown */}
      <select
        value={selectedGenre}
        onChange={(e) => setSelectedGenre(e.target.value)}
      >
        {genres.map(genre => (
          <option key={genre} value={genre}>
            {genre === 'all' ? 'All Genres' : genre}
          </option>
        ))}
      </select>

      {/* Availability checkbox */}
      <label>
        <input
          type="checkbox"
          checked={showOnlyAvailable}
          onChange={(e) => setShowOnlyAvailable(e.target.checked)}
        />
        Only show available
      </label>

      {/* Results */}
      <p>Found {filteredBooks.length} books</p>

      <ul>
        {filteredBooks.map(book => (
          <li key={book.id}>
            <strong>{book.title}</strong> by {book.author}
            <span> [{book.genre}]</span>
            <span> {book.available ? "✓ Available" : "✗ Checked out"}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default BookFilter;
```

**Test scenarios:**
1. No filters: 8 books
2. Genre "Sci-Fi": 2 books (1984, Dune)
3. "Tolkien" search: 2 books
4. Only available: 6 books
5. Sci-Fi + available: 2 books
6. "the" + Fantasy + available: 1 book (The Lord of the Rings)

**Success criteria:**
- [ ] Search works for title AND author
- [ ] Genre filter works
- [ ] Availability filter works
- [ ] All filters combine correctly (AND logic)

---

## Part 4: Combining Everything

Now let's put parent-child communication AND filtering together!

### Exercise 4.1: Filter Controls in Child (Medium-Hard)
**Files**:
- `src/exercises/PeopleList.jsx` (parent - owns data and filtered result)
- `src/exercises/FilterControls.jsx` (child - UI for filter controls)

**Task**: The parent owns the data and filter state. The child provides the UI for changing filters.

**PeopleList.jsx (Parent):**
```jsx
import { useState } from 'react';
import FilterControls from './FilterControls';

function PeopleList() {
  const [searchTerm, setSearchTerm] = useState('');
  const [ageFilter, setAgeFilter] = useState('all'); // 'all', 'under30', '30plus'

  const people = [
    { id: 1, name: "Alice Johnson", age: 28, city: "New York" },
    { id: 2, name: "Bob Smith", age: 35, city: "Los Angeles" },
    { id: 3, name: "Carol Williams", age: 24, city: "Chicago" },
    { id: 4, name: "David Brown", age: 42, city: "New York" },
    { id: 5, name: "Eva Martinez", age: 31, city: "Miami" },
    { id: 6, name: "Frank Lee", age: 27, city: "Chicago" },
  ];

  // Filter logic stays in parent
  const filteredPeople = people.filter(person => {
    const matchesSearch = person.name.toLowerCase().includes(searchTerm.toLowerCase());

    let matchesAge = true;
    if (ageFilter === 'under30') matchesAge = person.age < 30;
    if (ageFilter === '30plus') matchesAge = person.age >= 30;

    return matchesSearch && matchesAge;
  });

  // These handlers will be passed to child
  const handleSearchChange = (newSearch) => {
    setSearchTerm(newSearch);
  };

  const handleAgeFilterChange = (newFilter) => {
    setAgeFilter(newFilter);
  };

  return (
    <div>
      <h2>People Directory</h2>

      {/* Child component handles the UI, parent handles the logic */}
      <FilterControls
        searchTerm={searchTerm}
        onSearchChange={handleSearchChange}
        ageFilter={ageFilter}
        onAgeFilterChange={handleAgeFilterChange}
      />

      <p>Showing {filteredPeople.length} of {people.length} people</p>

      <ul>
        {filteredPeople.map(person => (
          <li key={person.id}>
            {person.name}, {person.age} - {person.city}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default PeopleList;
```

**Your task - create FilterControls.jsx:**
```jsx
function FilterControls({
  searchTerm,
  onSearchChange,
  ageFilter,
  onAgeFilterChange
}) {
  // This component:
  // - Receives current values from parent (searchTerm, ageFilter)
  // - Calls parent functions when user changes something

  return (
    <div className="filter-controls">
      {/* Search input */}
      <input
        type="text"
        value={searchTerm}
        onChange={(e) => /* call onSearchChange with new value */}
        placeholder="Search by name..."
      />

      {/* Age filter buttons */}
      <div>
        <button
          onClick={() => /* call onAgeFilterChange('all') */}
          style={{ fontWeight: ageFilter === 'all' ? 'bold' : 'normal' }}
        >
          All Ages
        </button>
        <button
          onClick={() => /* call onAgeFilterChange('under30') */}
          style={{ fontWeight: ageFilter === 'under30' ? 'bold' : 'normal' }}
        >
          Under 30
        </button>
        <button
          onClick={() => /* call onAgeFilterChange('30plus') */}
          style={{ fontWeight: ageFilter === '30plus' ? 'bold' : 'normal' }}
        >
          30+
        </button>
      </div>
    </div>
  );
}

export default FilterControls;
```

**Key insight**:
- Parent OWNS the state (searchTerm, ageFilter)
- Parent DOES the filtering
- Child DISPLAYS the controls
- Child CALLS parent functions to request changes

**Success criteria:**
- [ ] Search input filters the list
- [ ] Age buttons filter the list
- [ ] Active age button is bold
- [ ] Child doesn't have its own state for filters

---

### Exercise 4.2: Complete Filter System (Hard)
**Files**:
- `src/exercises/MovieApp.jsx` (parent)
- `src/exercises/SearchBar.jsx` (child)
- `src/exercises/GenreFilter.jsx` (child)
- `src/exercises/MovieCard.jsx` (child)

**Task**: Build a complete movie filtering system with multiple child components.

**MovieApp.jsx (Parent):**
```jsx
import { useState } from 'react';
import SearchBar from './SearchBar';
import GenreFilter from './GenreFilter';
import MovieCard from './MovieCard';

function MovieApp() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('all');

  const movies = [
    { id: 1, title: "Inception", year: 2010, genre: "Sci-Fi", rating: 8.8 },
    { id: 2, title: "The Dark Knight", year: 2008, genre: "Action", rating: 9.0 },
    { id: 3, title: "Interstellar", year: 2014, genre: "Sci-Fi", rating: 8.6 },
    { id: 4, title: "The Godfather", year: 1972, genre: "Drama", rating: 9.2 },
    { id: 5, title: "Pulp Fiction", year: 1994, genre: "Drama", rating: 8.9 },
    { id: 6, title: "The Matrix", year: 1999, genre: "Sci-Fi", rating: 8.7 },
    { id: 7, title: "Die Hard", year: 1988, genre: "Action", rating: 8.2 },
    { id: 8, title: "Gladiator", year: 2000, genre: "Action", rating: 8.5 },
  ];

  const genres = ['all', 'Sci-Fi', 'Action', 'Drama'];

  // Filtering logic
  const filteredMovies = movies.filter(movie => {
    const matchesSearch = movie.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesGenre = selectedGenre === 'all' || movie.genre === selectedGenre;
    return matchesSearch && matchesGenre;
  });

  return (
    <div className="movie-app">
      <h1>Movie Database</h1>

      <div className="controls">
        <SearchBar
          value={searchTerm}
          onChange={setSearchTerm}
        />

        <GenreFilter
          genres={genres}
          selected={selectedGenre}
          onSelect={setSelectedGenre}
        />
      </div>

      <p>Found {filteredMovies.length} movies</p>

      <div className="movie-grid">
        {filteredMovies.map(movie => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  );
}

export default MovieApp;
```

**Your task - create the three child components:**

**SearchBar.jsx:**
```jsx
function SearchBar({ value, onChange }) {
  return (
    // Input that displays value and calls onChange with new value
  );
}
export default SearchBar;
```

**GenreFilter.jsx:**
```jsx
function GenreFilter({ genres, selected, onSelect }) {
  return (
    // Map over genres to create buttons
    // Highlight the selected one
    // Call onSelect when clicked
  );
}
export default GenreFilter;
```

**MovieCard.jsx:**
```jsx
function MovieCard({ movie }) {
  return (
    // Display movie title, year, genre, and rating
  );
}
export default MovieCard;
```

**Success criteria:**
- [ ] Search filters by title
- [ ] Genre buttons filter by genre
- [ ] Both filters work together
- [ ] Each child component is simple and focused
- [ ] All state lives in the parent

---

## 🧪 How to Test Your Understanding

After completing the exercises, you should be able to answer:

### Props Down (Parent → Child)
1. How do I pass a string/number/boolean to a child?
2. How do I pass an object or array to a child?
3. How do I pass a function to a child?

### Lifting State Up (Child → Parent)
1. Why can't a child directly modify parent's state?
2. How does the child "tell" the parent something happened?
3. What's the pattern for controlled inputs?

### Filtering
1. What does `.filter()` return?
2. How do I filter by one condition?
3. How do I combine multiple filter conditions?
4. How do I make a case-insensitive search?

---

## 📋 Progress Tracker

### Part 1: Props Down
- [ ] Exercise 1.1: Display a Product
- [ ] Exercise 1.2: Temperature Display
- [ ] Exercise 1.3: User Card with Nested Data

### Part 2: Lifting State Up
- [ ] Exercise 2.1: Simple Counter Control
- [ ] Exercise 2.2: Name Input Form
- [ ] Exercise 2.3: Color Picker
- [ ] Exercise 2.4: Shopping Item with Quantity

### Part 3: Filtering
- [ ] Exercise 3.1: Static Filters
- [ ] Exercise 3.2: Filter Objects by Property
- [ ] Exercise 3.3: Dynamic Filter with Buttons
- [ ] Exercise 3.4: Search Filter
- [ ] Exercise 3.5: Multiple Filter Criteria

### Part 4: Combined
- [ ] Exercise 4.1: Filter Controls in Child
- [ ] Exercise 4.2: Complete Filter System

---

**Start with Part 1 and work through each exercise in order. The difficulty increases gradually, and each exercise builds on the previous concepts.**

Good luck! 🎯
