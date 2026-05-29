import React, { useEffect, useState } from 'react'
import { getStudents, getAttendanceForDate, saveAttendance } from '../store/localStore'

function formatDate(date) {
  return date.toISOString().slice(0, 10)
}

export default function Attendance() {
  const [students, setStudents] = useState([])
  const [date, setDate] = useState(formatDate(new Date()))
  const [records, setRecords] = useState({})

  useEffect(() => {
    const savedStudents = getStudents()
    setStudents(savedStudents)
  }, [])

  useEffect(() => {
    const attendance = getAttendanceForDate(date)
    const nextRecords = {}

    students.forEach((student) => {
      nextRecords[student.id] = attendance?.records?.find((r) => r.studentId === student.id)?.present ?? false
    })

    setRecords(nextRecords)
  }, [date, students])

  function toggleAttendance(studentId) {
    setRecords((prev) => ({ ...prev, [studentId]: !prev[studentId] }))
  }

  function handleSave() {
    const attendance = {
      date,
      records: students.map((student) => ({ studentId: student.id, present: !!records[student.id] }))
    }
    saveAttendance(attendance)
  }

  const presentCount = students.filter((student) => records[student.id]).length

  return (
    <div>
      <h2>Attendance</h2>
      <p>Track attendance for students by date.</p>

      <div style={{ marginBottom: '16px' }}>
        <label htmlFor="attendance-date">Date:</label>{' '}
        <input
          id="attendance-date"
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
        <button onClick={handleSave} style={{ marginLeft: 12 }}>
          Save Attendance
        </button>
      </div>

      {students.length ? (
        <>
          <p>{presentCount} of {students.length} present</p>
          <table className="table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Present</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student) => (
                <tr key={student.id}>
                  <td>{student.id}</td>
                  <td>{student.name}</td>
                  <td>
                    <label>
                      <input
                        type="checkbox"
                        checked={!!records[student.id]}
                        onChange={() => toggleAttendance(student.id)}
                      />
                      {' '}Present
                    </label>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      ) : (
        <p>No students available for attendance. Add students first.</p>
      )}
    </div>
  )
}
