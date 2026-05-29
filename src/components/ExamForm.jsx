import React, { useEffect, useState } from 'react'

export default function ExamForm({ exam = null, onSave, onCancel }) {
  const [form, setForm] = useState({ title: '', date: '', subject: '', totalMarks: '', passingMarks: '' })

  useEffect(() => {
    if (exam) {
      setForm({
        title: exam.title || '',
        date: exam.date || '',
        subject: exam.subject || '',
        totalMarks: exam.totalMarks ?? '',
        passingMarks: exam.passingMarks ?? '',
      })
    } else {
      setForm({ title: '', date: '', subject: '', totalMarks: '', passingMarks: '' })
    }
  }, [exam])

  function submit(e) {
    e.preventDefault()
    const payload = {
      ...form,
      totalMarks: Number(form.totalMarks),
      passingMarks: Number(form.passingMarks),
    }
    if (exam && exam.id) payload.id = exam.id
    onSave(payload)
  }

  return (
    <form onSubmit={submit} className="student-form">
      <div>
        <label>Exam Title</label>
        <input
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          required
        />
      </div>
      <div>
        <label>Date</label>
        <input
          type="date"
          value={form.date}
          onChange={(e) => setForm({ ...form, date: e.target.value })}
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
        <label>Total Marks</label>
        <input
          type="number"
          min="0"
          value={form.totalMarks}
          onChange={(e) => setForm({ ...form, totalMarks: e.target.value })}
          required
        />
      </div>
      <div>
        <label>Passing Marks</label>
        <input
          type="number"
          min="0"
          value={form.passingMarks}
          onChange={(e) => setForm({ ...form, passingMarks: e.target.value })}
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
