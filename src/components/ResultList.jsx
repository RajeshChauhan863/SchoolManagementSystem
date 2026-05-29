import React from 'react'

export default function ResultList({ results = [], students = [], exams = [], onEdit = () => {}, onDelete = () => {} }) {
  if (!results.length) return <p>No results recorded yet.</p>

  const lookupStudent = Object.fromEntries(students.map((s) => [s.id, s.name]))
  const lookupExam = Object.fromEntries(exams.map((e) => [e.id, e.title]))

  return (
    <table className="table">
      <thead>
        <tr>
          <th>ID</th>
          <th>Student</th>
          <th>Exam</th>
          <th>Score</th>
          <th>Remarks</th>
          <th>Status</th>
          <th></th>
        </tr>
      </thead>
      <tbody>
        {results.map((result) => {
          const exam = exams.find((e) => e.id === result.examId)
          const passed = exam ? result.score >= exam.passingMarks : false
          return (
            <tr key={result.id}>
              <td>{result.id}</td>
              <td>{lookupStudent[result.studentId] || 'Unknown'}</td>
              <td>{lookupExam[result.examId] || 'Unknown'}</td>
              <td>{result.score}</td>
              <td>{result.remarks}</td>
              <td>{passed ? 'Pass' : 'Fail'}</td>
              <td>
                <button onClick={() => onEdit(result)}>Edit</button>{' '}
                <button onClick={() => onDelete(result.id)}>Delete</button>
              </td>
            </tr>
          )
        })}
      </tbody>
    </table>
  )
}
