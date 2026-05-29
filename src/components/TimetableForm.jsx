import React, { useEffect, useState } from 'react'

const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday']

export default function TimetableForm({ entry = null, onSave, onCancel }) {
  const [form, setForm] = useState({
    day: 'Monday',
    startTime: '08:00',
    endTime: '09:00',
    subject: '',
    teacher: '',
    room: '',
  })

  useEffect(() => {
    if (entry) {
      setForm({
        day: entry.day || 'Monday',
        startTime: entry.startTime || '08:00',
        endTime: entry.endTime || '09:00',
        subject: entry.subject || '',
        teacher: entry.teacher || '',
        room: entry.room || '',
      })
    } else {
      setForm({ day: 'Monday', startTime: '08:00', endTime: '09:00', subject: '', teacher: '', room: '' })
    }
  }, [entry])

  function submit(e) {
    e.preventDefault()
    const payload = { ...form }
    if (entry && entry.id) payload.id = entry.id
    onSave(payload)
  }

  return (
    <form onSubmit={submit} className="student-form">
      <div>
        <label>Day</label>
        <select value={form.day} onChange={(e) => setForm({ ...form, day: e.target.value })}>
          {days.map((day) => (
            <option key={day} value={day}>
              {day}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label>Start Time</label>
        <input type="time" value={form.startTime} onChange={(e) => setForm({ ...form, startTime: e.target.value })} required />
      </div>
      <div>
        <label>End Time</label>
        <input type="time" value={form.endTime} onChange={(e) => setForm({ ...form, endTime: e.target.value })} required />
      </div>
      <div>
        <label>Subject</label>
        <input value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} required />
      </div>
      <div>
        <label>Teacher</label>
        <input value={form.teacher} onChange={(e) => setForm({ ...form, teacher: e.target.value })} required />
      </div>
      <div>
        <label>Room</label>
        <input value={form.room} onChange={(e) => setForm({ ...form, room: e.target.value })} required />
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
