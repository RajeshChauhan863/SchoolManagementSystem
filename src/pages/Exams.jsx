import React, { useEffect, useState } from 'react'
import { getExams, saveExams, seedExams } from '../store/localStore'
import ExamList from '../components/ExamList'
import ExamForm from '../components/ExamForm'

export default function Exams() {
  const [exams, setExams] = useState([])
  const [editing, setEditing] = useState(null)

  useEffect(() => {
    const data = seedExams()
    setExams(data)
  }, [])

  function handleSave(exam) {
    let next
    if (exam.id) {
      next = exams.map((item) => (item.id === exam.id ? exam : item))
    } else {
      const id = exams.length ? Math.max(...exams.map((item) => item.id)) + 1 : 1
      next = [...exams, { ...exam, id }]
    }
    setExams(next)
    saveExams(next)
    setEditing(null)
  }

  function handleDelete(id) {
    const next = exams.filter((item) => item.id !== id)
    setExams(next)
    saveExams(next)
  }

  return (
    <div>
      <h2>Examinations</h2>
      <p>Manage exams and exam schedules for your school.</p>
      <ExamList exams={exams} onEdit={setEditing} onDelete={handleDelete} />
      <h3>{editing ? 'Edit Exam' : 'Add Exam'}</h3>
      <ExamForm exam={editing} onSave={handleSave} onCancel={() => setEditing(null)} />
    </div>
  )
}
