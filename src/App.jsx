import React, { useState, useEffect } from 'react'

const STORAGE_KEY = 'todo_react_vite_items'

function TodoItem({ item, onToggle, onDelete }) {
  return (
    <li className={item.completed ? 'completed' : ''}>
      <label>
        <input type="checkbox" checked={item.completed} onChange={() => onToggle(item.id)} />
        <span className="text">{item.text}</span>
      </label>
      <button className="delete" onClick={() => onDelete(item.id)}>×</button>
    </li>
  )
}

export default function App() {
  const [items, setItems] = useState([])
  const [text, setText] = useState('')

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) setItems(JSON.parse(raw))
    } catch(e) { console.error(e) }
  }, [])

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  }, [items])

  function addItem(e) {
    e.preventDefault()
    if (!text.trim()) return
    const newItem = { id: Date.now(), text: text.trim(), completed: false }
    setItems([newItem, ...items])
    setText('')
  }

  function toggleItem(id) {
    setItems(items.map(it => it.id === id ? {...it, completed: !it.completed} : it))
  }

  function deleteItem(id) {
    setItems(items.filter(it => it.id !== id))
  }

  function clearCompleted() {
    setItems(items.filter(it => !it.completed))
  }

  return (
    <div className="app">
      <header>
        <h1>To‑Do List</h1>
        <p className="subtitle">Simple Vite + React example (localStorage)</p>
      </header>

      <form onSubmit={addItem} className="add-form">
        <input
          value={text}
          onChange={e => setText(e.target.value)}
          placeholder="Add a new task..."
        />
        <button type="submit">Add</button>
      </form>

      <section className="list-section">
        <ul className="todo-list">
          {items.length === 0 && <li className="empty">No tasks — add one above.</li>}
          {items.map(item =>
            <TodoItem key={item.id} item={item} onToggle={toggleItem} onDelete={deleteItem} />
          )}
        </ul>

        <footer className="list-footer">
          <div>{items.filter(i => !i.completed).length} items left</div>
          <div className="actions">
            <button onClick={clearCompleted}>Clear completed</button>
          </div>
        </footer>
      </section>
    </div>
  )
}
