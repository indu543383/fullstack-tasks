export const api = {
  async list({ status = '', q = '' } = {}) {
    const qs = new URLSearchParams()
    if (status) qs.set('status', status)
    if (q) qs.set('q', q)
    const res = await fetch(`/api/tasks?${qs.toString()}`)
    if (!res.ok) throw new Error('Failed to fetch tasks')
    return res.json()
  },
  async create(body) {
    const res = await fetch('/api/tasks', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    })
    if (!res.ok) throw new Error('Failed to create task')
    return res.json()
  },
  async update(id, body) {
    const res = await fetch(`/api/tasks/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    })
    if (!res.ok) throw new Error('Failed to update task')
    return res.json()
  },
  async remove(id) {
    const res = await fetch(`/api/tasks/${id}`, { method: 'DELETE' })
    if (!res.ok) throw new Error('Failed to delete task')
    return res.json()
  }
}
