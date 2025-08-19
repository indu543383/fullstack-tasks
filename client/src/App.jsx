import React, { useEffect, useMemo, useState } from 'react'
import { api } from './api'
import TaskForm from './components/TaskForm'
import TaskList from './components/TaskList'

export default function App() {
  const [tasks, setTasks] = useState([])
  const [status, setStatus] = useState('all')
  const [q, setQ] = useState('')
  const filtered = useMemo(() => {
    return tasks.filter(t => (status === 'all' ? true : t.status === status))
                .filter(t => (q ? (t.title.toLowerCase().includes(q.toLowerCase()) || (t.notes||'').toLowerCase().includes(q.toLowerCase())) : true))
  }, [tasks, status, q])

  async function refresh() {
    const data = await api.list({ status: status === 'all' ? '' : status, q })
    setTasks(data.tasks)
  }

  useEffect(() => { refresh() }, [])
  useEffect(() => { refresh() }, [status, q])

  async function addTask(input) {
    const { task } = await api.create(input)
    setTasks(prev => [task, ...prev])
  }

  async function toggleDone(id) {
    const item = tasks.find(t => t.id === id)
    const { task } = await api.update(id, { status: item.status === 'open' ? 'done' : 'open' })
    setTasks(prev => prev.map(t => t.id === id ? task : t))
  }

  async function remove(id) {
    await api.remove(id)
    setTasks(prev => prev.filter(t => t.id !== id))
  }

  return (
    <div className="container">
      <header>
        <h1>Tasks</h1>
        <div className="controls">
          <input placeholder="Search..." value={q} onChange={e => setQ(e.target.value)} />
          <select value={status} onChange={e => setStatus(e.target.value)}>
            <option value="all">All</option>
            <option value="open">Open</option>
            <option value="done">Done</option>
          </select>
        </div>
      </header>

      <TaskForm onSubmit={addTask} />

      <TaskList tasks={filtered} onToggle={toggleDone} onRemove={remove} />
      <footer>React + Express • File-backed JSON DB • Vite</footer>
    </div>
  )
}
