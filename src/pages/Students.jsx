import React, { useEffect, useState } from 'react'
import { getStudents, saveStudents, seedStudents } from '../store/localStore'
import StudentList from '../components/StudentList'
import StudentForm from '../components/StudentForm'

export default function Students() {
  const [students, setStudents] = useState([])
  const [editing, setEditing] = useState(null)
  const [activeTab, setActiveTab] = useState('list')

  useEffect(() => {
    const data = seedStudents()
    setStudents(data)
  }, [])

  function handleSave(student) {
    let next
    if (student.id) {
      next = students.map((s) => (s.id === student.id ? student : s))
    } else {
      const id = students.length ? Math.max(...students.map((s) => s.id)) + 1 : 1
      next = [...students, { ...student, id }]
    }
    setStudents(next)
    saveStudents(next)
    setEditing(null)
    setActiveTab('list')
  }

  function handleDelete(id) {
    const next = students.filter((s) => s.id !== id)
    setStudents(next)
    saveStudents(next)
  }

  function handleEdit(student) {
    setEditing(student)
    setActiveTab('add')
  }

  return (
    <div>
      <h2>Students</h2>
      <div className="student-tabs">
        <button
          type="button"
          className={`student-tab ${activeTab === 'list' ? 'active' : ''}`}
          onClick={() => {
            setActiveTab('list')
            setEditing(null)
          }}
        >
          Student List
        </button>
        <button
          type="button"
          className={`student-tab ${activeTab === 'add' ? 'active' : ''}`}
          onClick={() => {
            setActiveTab('add')
            setEditing(null)
          }}
        >
          Add Student
        </button>
      </div>

      <div className="student-panel">
        {activeTab === 'list' ? (
          <StudentList students={students} onEdit={handleEdit} onDelete={handleDelete} />
        ) : (
          <>
            <h3>{editing ? 'Edit Student' : 'Add Student'}</h3>
            <StudentForm onSave={handleSave} student={editing} onCancel={() => {
              setEditing(null)
              setActiveTab('list')
            }} />
          </>
        )}
      </div>
    </div>
  )
}
