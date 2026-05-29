import React, { useEffect, useState } from 'react'

export default function TeacherForm({ teacher = null, onSave, onCancel }) {
  const [form, setForm] = useState({ name: '', subject: '', email: '' })

  useEffect(() => {
    if (teacher) {
      setForm({
        name: teacher.name || '',
        subject: teacher.subject || '',
        email: teacher.email || '',
      })
    } else {
      setForm({ name: '', subject: '', email: '' })
    }
  }, [teacher])

  function submit(e) {
    e.preventDefault()
    const payload = { ...form }
    if (teacher && teacher.id) payload.id = teacher.id
    onSave(payload)
  }

  return (
    <form onSubmit={submit} className="student-form">
      <div>
        <label>Name</label>
        <input
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
        />
      </div>
      <div>
        <label>Subject</label>
        <input
          value={form.subject}
          onChange={(e) => setForm({ ...form, subject: e.target.value })}
          required
        />
      </div>
      <div>
        <label>Email</label>
        <input
          type="email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          required
        />
      </div>
      <div>
        <button type="submit">Save</button>
        <button type="button" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </form>
  )
}
