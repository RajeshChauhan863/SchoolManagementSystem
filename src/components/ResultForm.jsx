import React, { useEffect, useState } from 'react'

export default function ResultForm({ result = null, students = [], exams = [], onSave, onCancel }) {
  const [form, setForm] = useState({ studentId: '', examId: '', score: '', remarks: '' })

  useEffect(() => {
    if (result) {
      setForm({
        studentId: result.studentId || '',
        examId: result.examId || '',
        score: result.score ?? '',
        remarks: result.remarks || '',
      })
    } else {
      setForm({ studentId: students[0]?.id || '', examId: exams[0]?.id || '', score: '', remarks: '' })
    }
  }, [result, students, exams])

  function submit(e) {
    e.preventDefault()
    if (!form.studentId || !form.examId) return
    const payload = {
      ...form,
      studentId: Number(form.studentId),
      examId: Number(form.examId),
      score: Number(form.score),
    }
    if (result && result.id) payload.id = result.id
    onSave(payload)
  }

  return (
    <form onSubmit={submit} className="student-form">
      <div>
        <label>Student</label>
        <select value={form.studentId} onChange={(e) => setForm({ ...form, studentId: e.target.value })} required>
          <option value="">Select student</option>
          {students.map((student) => (
            <option key={student.id} value={student.id}>
              {student.name}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label>Exam</label>
        <select value={form.examId} onChange={(e) => setForm({ ...form, examId: e.target.value })} required>
          <option value="">Select exam</option>
          {exams.map((exam) => (
            <option key={exam.id} value={exam.id}>
              {exam.title}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label>Score</label>
        <input
          type="number"
          min="0"
          value={form.score}
          onChange={(e) => setForm({ ...form, score: e.target.value })}
          required
        />
      </div>
      <div>
        <label>Remarks</label>
        <input
          value={form.remarks}
          onChange={(e) => setForm({ ...form, remarks: e.target.value })}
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
