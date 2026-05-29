import React, { useEffect, useState } from 'react'
import { getTimetable, saveTimetable, seedTimetable } from '../store/localStore'
import TimetableList from '../components/TimetableList'
import TimetableForm from '../components/TimetableForm'

export default function Timetable() {
  const [entries, setEntries] = useState([])
  const [editing, setEditing] = useState(null)

  useEffect(() => {
    const data = seedTimetable()
    setEntries(data)
  }, [])

  function handleSave(entry) {
    let next
    if (entry.id) {
      next = entries.map((item) => (item.id === entry.id ? entry : item))
    } else {
      const id = entries.length ? Math.max(...entries.map((item) => item.id)) + 1 : 1
      next = [...entries, { ...entry, id }]
    }
    setEntries(next)
    saveTimetable(next)
    setEditing(null)
  }

  function handleDelete(id) {
    const next = entries.filter((item) => item.id !== id)
    setEntries(next)
    saveTimetable(next)
  }

  return (
    <div>
      <h2>Timetable Scheduling</h2>
      <p>Create and manage class schedule entries.</p>
      <TimetableList entries={entries} onEdit={setEditing} onDelete={handleDelete} />
      <h3>{editing ? 'Edit Schedule Entry' : 'Add Schedule Entry'}</h3>
      <TimetableForm entry={editing} onSave={handleSave} onCancel={() => setEditing(null)} />
    </div>
  )
}
