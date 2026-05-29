import React, { useEffect, useState } from 'react'

export default function StudentForm({ student = null, onSave, onCancel }) {
  const [form, setForm] = useState({ name: '', age: '', grade: '' })

  useEffect(() => {
    if (student) setForm({ name: student.name || '', age: student.age || '', grade: student.grade || '' })
    else setForm({ name: '', age: '', grade: '' })
  }, [student])

  function submit(e) {
    e.preventDefault()
    const payload = { ...form }
    if (student && student.id) payload.id = student.id
    onSave({ ...payload, age: Number(payload.age) })
  }

  return (
    <form onSubmit={submit} className="student-form">
      <div>
        <label>Name</label>
        <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
      </div>
      <div>
        <label>Age</label>
        <input type="number" value={form.age} onChange={(e) => setForm({ ...form, age: e.target.value })} required />
      </div>
      <div>
        <label>Grade</label>
        <input value={form.grade} onChange={(e) => setForm({ ...form, grade: e.target.value })} required />
      </div>
      <div>
        <button type="submit">Save</button>
        <button type="button" onClick={onCancel}>Cancel</button>
      </div>
    </form>
  )
}
