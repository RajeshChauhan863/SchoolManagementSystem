import React, { useEffect, useState } from 'react'

export default function FeeForm({ fee = null, onSave, onCancel }) {
  const [form, setForm] = useState({ student: '', amount: '', dueDate: '', status: 'unpaid' })

  useEffect(() => {
    if (fee) {
      setForm({
        student: fee.student || '',
        amount: fee.amount ?? '',
        dueDate: fee.dueDate || '',
        status: fee.status || 'unpaid',
      })
    } else {
      setForm({ student: '', amount: '', dueDate: '', status: 'unpaid' })
    }
  }, [fee])

  function submit(e) {
    e.preventDefault()
    const payload = { ...form, amount: Number(form.amount) }
    if (fee && fee.id) payload.id = fee.id
    onSave(payload)
  }

  return (
    <form onSubmit={submit} className="student-form">
      <div>
        <label>Student</label>
        <input
          value={form.student}
          onChange={(e) => setForm({ ...form, student: e.target.value })}
          required
        />
      </div>
      <div>
        <label>Amount</label>
        <input
          type="number"
          min="0"
          step="0.01"
          value={form.amount}
          onChange={(e) => setForm({ ...form, amount: e.target.value })}
          required
        />
      </div>
      <div>
        <label>Due Date</label>
        <input
          type="date"
          value={form.dueDate}
          onChange={(e) => setForm({ ...form, dueDate: e.target.value })}
          required
        />
      </div>
      <div>
        <label>Status</label>
        <select
          value={form.status}
          onChange={(e) => setForm({ ...form, status: e.target.value })}
        >
          <option value="unpaid">Unpaid</option>
          <option value="paid">Paid</option>
        </select>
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
