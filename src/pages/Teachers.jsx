import React, { useEffect, useState } from 'react'
import { getTeachers, saveTeachers, seedTeachers } from '../store/localStore'
import TeacherList from '../components/TeacherList'
import TeacherForm from '../components/TeacherForm'

export default function Teachers() {
  const [teachers, setTeachers] = useState([])
  const [editing, setEditing] = useState(null)

  useEffect(() => {
    const data = seedTeachers()
    setTeachers(data)
  }, [])

  function handleSave(teacher) {
    let next
    if (teacher.id) {
      next = teachers.map((t) => (t.id === teacher.id ? teacher : t))
    } else {
      const id = teachers.length ? Math.max(...teachers.map((t) => t.id)) + 1 : 1
      next = [...teachers, { ...teacher, id }]
    }
    setTeachers(next)
    saveTeachers(next)
    setEditing(null)
  }

  function handleDelete(id) {
    const next = teachers.filter((t) => t.id !== id)
    setTeachers(next)
    saveTeachers(next)
  }

  return (
    <div>
      <h2>Teachers</h2>
      <TeacherList teachers={teachers} onEdit={setEditing} onDelete={handleDelete} />
      <h3>{editing ? 'Edit Teacher' : 'Add Teacher'}</h3>
      <TeacherForm teacher={editing} onSave={handleSave} onCancel={() => setEditing(null)} />
    </div>
  )
}
