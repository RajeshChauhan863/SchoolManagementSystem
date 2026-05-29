import React, { useEffect, useState } from 'react'

export default function LibraryForm({ book = null, students = [], teachers = [], onSave, onCancel }) {
  const [form, setForm] = useState({
    title: '',
    author: '',
    isbn: '',
    status: 'available',
    borrowerType: 'student',
    borrowerId: '',
  })

  useEffect(() => {
    if (book) {
      setForm({
        title: book.title || '',
        author: book.author || '',
        isbn: book.isbn || '',
        status: book.status || 'available',
        borrowerType: book.borrowerType || 'student',
        borrowerId: book.borrowerId ?? '',
      })
    } else {
      setForm({ title: '', author: '', isbn: '', status: 'available', borrowerType: 'student', borrowerId: '' })
    }
  }, [book])

  const borrowers = form.borrowerType === 'teacher' ? teachers : students

  function submit(e) {
    e.preventDefault()
    if (form.status === 'borrowed' && !form.borrowerId) return
    const payload = {
      ...form,
      borrowerId: form.borrowerId ? Number(form.borrowerId) : null,
    }
    if (book && book.id) payload.id = book.id
    onSave(payload)
  }

  function handleStatusChange(value) {
    const next = { ...form, status: value }
    if (value === 'available') {
      next.borrowerType = 'student'
      next.borrowerId = ''
    }
    setForm(next)
  }

  return (
    <form onSubmit={submit} className="student-form">
      <div>
        <label>Title</label>
        <input
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          required
        />
      </div>
      <div>
        <label>Author</label>
        <input
          value={form.author}
          onChange={(e) => setForm({ ...form, author: e.target.value })}
          required
        />
      </div>
      <div>
        <label>ISBN</label>
        <input
          value={form.isbn}
          onChange={(e) => setForm({ ...form, isbn: e.target.value })}
          required
        />
      </div>
      <div>
        <label>Status</label>
        <select value={form.status} onChange={(e) => handleStatusChange(e.target.value)}>
          <option value="available">Available</option>
          <option value="borrowed">Borrowed</option>
        </select>
      </div>
      {form.status === 'borrowed' ? (
        <>
          <div>
            <label>Borrower Type</label>
            <select
              value={form.borrowerType}
              onChange={(e) => setForm({ ...form, borrowerType: e.target.value, borrowerId: '' })}
            >
              <option value="student">Student</option>
              <option value="teacher">Teacher</option>
            </select>
          </div>
          <div>
            <label>Borrower</label>
            <select
              value={form.borrowerId || ''}
              onChange={(e) => setForm({ ...form, borrowerId: e.target.value })}
              required
            >
              <option value="">Select borrower</option>
              {borrowers.map((person) => (
                <option key={person.id} value={person.id}>
                  {person.name}
                </option>
              ))}
            </select>
          </div>
        </>
      ) : null}
      <div>
        <button type="submit">Save</button>
        <button type="button" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </form>
  )
}
