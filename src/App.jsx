import React, { useState, useEffect, useRef } from 'react';
import './App.css';

function App() {
  // --- 1. STATE MANAGEMENT ---
  const [todos, setTodos] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [filter, setFilter] = useState('All');
  const [editingId, setEditingId] = useState(null);

  // --- 2. PERFORMANCE OPTIMIZATION (useRef) ---
  const inputRef = useRef(null);

  // --- 3. DATA PERSISTENCE (useEffect) ---
  // Load tasks on startup
  useEffect(() => {
    const savedTodos = localStorage.getItem('todo-app-data');
    if (savedTodos) {
      setTodos(JSON.parse(savedTodos));
    }
  }, []);

  // Save tasks when todos array changes
  useEffect(() => {
    localStorage.setItem('todo-app-data', JSON.stringify(todos));
  }, [todos]);

  // --- 4. CORE LOGIC ---
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    if (editingId) {
      // Edit mode
      setTodos(todos.map(t => t.id === editingId ? { ...t, text: inputValue } : t));
      setEditingId(null);
    } else {
      // Create mode
      const newTodo = { id: Date.now(), text: inputValue, completed: false };
      setTodos([...todos, newTodo]);
    }
    setInputValue('');
    inputRef.current.focus();
  };

  const toggleComplete = (id) => {
    setTodos(todos.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTask = (id) => {
    setTodos(todos.filter(t => t.id !== id));
  };

  const startEdit = (todo) => {
    setEditingId(todo.id);
    setInputValue(todo.text);
    inputRef.current.focus();
  };

  // Filtering Logic
  const filteredTodos = todos.filter(t => {
    if (filter === 'Completed') return t.completed;
    if (filter === 'Incomplete') return !t.completed;
    return true;
  });

  return (
    <div className="container">
      <h1>Task Manager</h1>

      <form onSubmit={handleSubmit} className="input-form">
        <input
          ref={inputRef}
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Enter a task..."
          className="main-input"
        />
        <button type="submit" className="add-btn">
          {editingId ? 'Update' : 'Add Task'}
        </button>
      </form>

      <div className="filter-shelf">
        {['All', 'Completed', 'Incomplete'].map(f => (
          <button 
            key={f} 
            onClick={() => setFilter(f)}
            className={`filter-btn ${filter === f ? 'active' : ''}`}
          >
            {f}
          </button>
        ))}
      </div>

      <ul className="todo-list">
        {filteredTodos.map(todo => (
          <li key={todo.id} className="todo-item">
            <span 
              className={`todo-text ${todo.completed ? 'done' : ''}`}
              onClick={() => toggleComplete(todo.id)}
            >
              {todo.text}
            </span>
            <div className="actions">
              <button onClick={() => startEdit(todo)} className="edit-btn">Edit</button>
              <button onClick={() => deleteTask(todo.id)} className="del-btn">Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;