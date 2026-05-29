import React from 'react'

export default function TimetableList({ entries = [], onEdit = () => {}, onDelete = () => {} }) {
  if (!entries.length) return <p>No timetable entries yet.</p>

  return (
    <table className="table">
      <thead>
        <tr>
          <th>Day</th>
          <th>Start</th>
          <th>End</th>
          <th>Subject</th>
          <th>Teacher</th>
          <th>Room</th>
          <th></th>
        </tr>
      </thead>
      <tbody>
        {entries.map((entry) => (
          <tr key={entry.id}>
            <td>{entry.day}</td>
            <td>{entry.startTime}</td>
            <td>{entry.endTime}</td>
            <td>{entry.subject}</td>
            <td>{entry.teacher}</td>
            <td>{entry.room}</td>
            <td>
              <button onClick={() => onEdit(entry)}>Edit</button>{' '}
              <button onClick={() => onDelete(entry.id)}>Delete</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
