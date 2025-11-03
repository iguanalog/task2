import { useEffect, useState } from 'react'
import './Todo.css'

interface TodoItem {
  id: string
  text: string
  completed: boolean
}

const STORAGE_KEY = 'lab-todos:v1'

export default function Todo() {
  const [items, setItems] = useState<TodoItem[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      return raw ? (JSON.parse(raw) as TodoItem[]) : []
    } catch {
      return []
    }
  })
  const [text, setText] = useState('')

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
    } catch {
      // ignore write errors (e.g., quota)
    }
  }, [items])

  function addItem(e?: React.FormEvent) {
    e?.preventDefault()
    const trimmed = text.trim()
    if (!trimmed) return
    const newItem: TodoItem = { id: cryptoRandomId(), text: trimmed, completed: false }
    setItems((s) => [newItem, ...s])
    setText('')
  }

  function toggle(id: string) {
    setItems((s) => s.map((it) => (it.id === id ? { ...it, completed: !it.completed } : it)))
  }

  function removeItem(id: string) {
    setItems((s) => s.filter((it) => it.id !== id))
  }

  return (
    <section className="todo-wrap">
      <h3>Lab To‑Do</h3>
      <form className="todo-form" onSubmit={addItem}>
        <input
          className="todo-input"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Add a task..."
          aria-label="New todo"
        />
        <button className="todo-add" type="submit">Add</button>
      </form>

      <ul className="todo-list">
        {items.length === 0 && <li className="todo-empty">No items yet</li>}
        {items.map((it) => (
          <li key={it.id} className={`todo-item ${it.completed ? 'completed' : ''}`}>
            <label>
              <input type="checkbox" checked={it.completed} onChange={() => toggle(it.id)} />
              <span className="todo-text">{it.text}</span>
            </label>
            <button className="todo-delete" onClick={() => removeItem(it.id)} aria-label={`Delete ${it.text}`}>
              ✕
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}

function cryptoRandomId() {
  // small helper for unique ids; falls back to timestamp if crypto isn't available
  try {
    return ([...crypto.getRandomValues(new Uint32Array(4))].map((n) => n.toString(36)).join(''))
  } catch {
    return String(Date.now())
  }
}
