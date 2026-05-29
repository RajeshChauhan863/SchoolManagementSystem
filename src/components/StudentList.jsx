import React from 'react'

export default function StudentList({ students = [], onEdit = () => {}, onDelete = () => {} }) {
  if (!students.length) return <p>No students yet.</p>

  return (
    <table className="table">
      <thead>
        <tr>
          <th>ID</th>
          <th>Name</th>
          <th>Age</th>
          <th>Grade</th>
          <th></th>
        </tr>
      </thead>
      <tbody>
        {students.map((s) => (
          <tr key={s.id}>
            <td>{s.id}</td>
            <td>{s.name}</td>
            <td>{s.age}</td>
            <td>{s.grade}</td>
            <td>
              <button className="btn-edit" onClick={() => onEdit(s)}>Edit</button>{' '}
              <button className="btn-delete" onClick={() => onDelete(s.id)}>Delete</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
