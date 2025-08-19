import React, { useState } from 'react'

export default function TaskForm({ onSubmit }) {
  const [title, setTitle] = useState('')
  const [notes, setNotes] = useState('')
  const [error, setError] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    const t = title.trim()
    if (!t) return setError('Title is required')
    if (t.length > 100) return setError('Title must be <= 100 chars')
    await onSubmit({ title: t, notes })
    setTitle('')
    setNotes('')
  }

  return (
    <form className="card" onSubmit={handleSubmit}>
      <div className="row">
        <input value={title} onChange={e => setTitle(e.target.value)} placeholder="New task title..." />
      </div>
      <div className="row">
        <textarea value={notes} onChange={e => setNotes(e.target.value)} placeholder="Notes (optional)" rows={3} />
      </div>
      {error && <div className="error">{error}</div>}
      <button type="submit">Add Task</button>
    </form>
  )
}
