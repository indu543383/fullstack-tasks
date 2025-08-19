import React from 'react'

export default function TaskList({ tasks, onToggle, onRemove }) {
  if (!tasks.length) return <p className="muted">No tasks yet. Add one above!</p>

  return (
    <ul className="list">
      {tasks.map(t => (
        <li key={t.id} className={`item ${t.status === 'done' ? 'done' : ''}`}>
          <div className="main">
            <input type="checkbox" checked={t.status === 'done'} onChange={() => onToggle(t.id)} />
            <div className="text">
              <div className="title">{t.title}</div>
              {t.notes && <div className="notes">{t.notes}</div>}
            </div>
          </div>
          <div className="meta">
            <time title={t.createdAt}>Created: {new Date(t.createdAt).toLocaleString()}</time>
          </div>
          <button className="danger" onClick={() => onRemove(t.id)}>Delete</button>
        </li>
      ))}
    </ul>
  )
}
