import React, { useEffect, useState } from 'react'
import { getBooks, saveBooks, seedBooks, getStudents, getTeachers } from '../store/localStore'
import LibraryList from '../components/LibraryList'
import LibraryForm from '../components/LibraryForm'

export default function Library() {
  const [books, setBooks] = useState([])
  const [students, setStudents] = useState([])
  const [teachers, setTeachers] = useState([])
  const [editing, setEditing] = useState(null)

  useEffect(() => {
    setStudents(getStudents())
    setTeachers(getTeachers())
    const data = seedBooks()
    setBooks(data)
  }, [])

  function handleSave(book) {
    let next
    if (book.id) {
      next = books.map((item) => (item.id === book.id ? book : item))
    } else {
      const id = books.length ? Math.max(...books.map((item) => item.id)) + 1 : 1
      next = [...books, { ...book, id }]
    }
    setBooks(next)
    saveBooks(next)
    setEditing(null)
  }

  function handleDelete(id) {
    const next = books.filter((item) => item.id !== id)
    setBooks(next)
    saveBooks(next)
  }

  return (
    <div>
      <h2>Library Management</h2>
      <p>Catalog books and track borrower status for the library.</p>
      <LibraryList books={books} students={students} teachers={teachers} onEdit={setEditing} onDelete={handleDelete} />
      <h3>{editing ? 'Edit Book' : 'Add Book'}</h3>
      <LibraryForm
        book={editing}
        students={students}
        teachers={teachers}
        onSave={handleSave}
        onCancel={() => setEditing(null)}
      />
    </div>
  )
}
