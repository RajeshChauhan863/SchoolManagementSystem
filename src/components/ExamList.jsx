import React from 'react'

export default function ExamList({ exams = [], onEdit = () => {}, onDelete = () => {} }) {
  if (!exams.length) return <p>No exam records yet.</p>

  return (
    <table className="table">
      <thead>
        <tr>
          <th>ID</th>
          <th>Title</th>
          <th>Date</th>
          <th>Subject</th>
          <th>Total Marks</th>
          <th>Passing Marks</th>
          <th></th>
        </tr>
      </thead>
      <tbody>
        {exams.map((exam) => (
          <tr key={exam.id}>
            <td>{exam.id}</td>
            <td>{exam.title}</td>
            <td>{exam.date}</td>
            <td>{exam.subject}</td>
            <td>{exam.totalMarks}</td>
            <td>{exam.passingMarks}</td>
            <td>
              <button onClick={() => onEdit(exam)}>Edit</button>{' '}
              <button onClick={() => onDelete(exam.id)}>Delete</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
