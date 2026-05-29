import React, { useEffect, useState } from 'react'

export default function MessageForm({ message = null, students = [], teachers = [], onSave, onCancel }) {
  const [form, setForm] = useState({ recipientType: 'student', recipientId: '', subject: '', body: '' })

  useEffect(() => {
    if (message) {
      setForm({
        recipientType: message.recipientType || 'student',
        recipientId: message.recipientId || '',
        subject: message.subject || '',
        body: message.body || '',
      })
    } else {
      setForm({
        recipientType: 'student',
        recipientId: students[0]?.id || teachers[0]?.id || '',
        subject: '',
        body: '',
      })
    }
  }, [message, students, teachers])

  const recipients = form.recipientType === 'teacher' ? teachers : students

  function submit(e) {
    e.preventDefault()
    const payload = {
      ...form,
      recipientId: Number(form.recipientId),
      sentAt: new Date().toISOString(),
    }
    if (message && message.id) payload.id = message.id
    onSave(payload)
  }

  return (
    <form onSubmit={submit} className="student-form">
      <div>
        <label>Recipient Type</label>
        <select
          value={form.recipientType}
          onChange={(e) => setForm({ ...form, recipientType: e.target.value, recipientId: '' })}
        >
          <option value="student">Student</option>
          <option value="teacher">Teacher</option>
        </select>
      </div>
      <div>
        <label>Recipient</label>
        <select
          value={form.recipientId}
          onChange={(e) => setForm({ ...form, recipientId: e.target.value })}
          required
        >
          <option value="">Select recipient</option>
          {recipients.map((recipient) => (
            <option key={recipient.id} value={recipient.id}>
              {recipient.name}
            </option>
          ))}
        </select>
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
        <label>Message</label>
        <textarea
          value={form.body}
          onChange={(e) => setForm({ ...form, body: e.target.value })}
          required
          rows="4"
        />
      </div>
      <div>
        <button type="submit">Send</button>
        <button type="button" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </form>
  )
}
