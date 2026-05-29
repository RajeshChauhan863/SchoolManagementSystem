import React from 'react'

export default function TeacherList({ teachers = [], onEdit = () => {}, onDelete = () => {} }) {
  if (!teachers.length) return <p>No teachers yet.</p>

  return (
    <table className="table">
      <thead>
        <tr>
          <th>ID</th>
          <th>Name</th>
          <th>Subject</th>
          <th>Email</th>
          <th></th>
        </tr>
      </thead>
      <tbody>
        {teachers.map((teacher) => (
          <tr key={teacher.id}>
            <td>{teacher.id}</td>
            <td>{teacher.name}</td>
            <td>{teacher.subject}</td>
            <td>{teacher.email}</td>
            <td>
              <button onClick={() => onEdit(teacher)}>Edit</button>{' '}
              <button onClick={() => onDelete(teacher.id)}>Delete</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
