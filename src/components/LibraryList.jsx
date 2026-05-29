import React from 'react'

export default function LibraryList({ books = [], students = [], teachers = [], onEdit = () => {}, onDelete = () => {} }) {
  if (!books.length) return <p>No books in the library yet.</p>

  const studentLookup = Object.fromEntries(students.map((student) => [student.id, student.name]))
  const teacherLookup = Object.fromEntries(teachers.map((teacher) => [teacher.id, teacher.name]))

  return (
    <table className="table">
      <thead>
        <tr>
          <th>ID</th>
          <th>Title</th>
          <th>Author</th>
          <th>ISBN</th>
          <th>Status</th>
          <th>Borrower</th>
          <th></th>
        </tr>
      </thead>
      <tbody>
        {books.map((book) => {
          const borrower = book.status === 'borrowed'
            ? book.borrowerType === 'teacher'
              ? teacherLookup[book.borrowerId] || 'Unknown Teacher'
              : studentLookup[book.borrowerId] || 'Unknown Student'
            : '—'

          return (
            <tr key={book.id}>
              <td>{book.id}</td>
              <td>{book.title}</td>
              <td>{book.author}</td>
              <td>{book.isbn}</td>
              <td>{book.status}</td>
              <td>{borrower}</td>
              <td>
                <button onClick={() => onEdit(book)}>Edit</button>{' '}
                <button onClick={() => onDelete(book.id)}>Delete</button>
              </td>
            </tr>
          )
        })}
      </tbody>
    </table>
  )
}
