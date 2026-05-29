import React from 'react'

export default function MessageList({ messages = [], students = [], teachers = [], onEdit = () => {}, onDelete = () => {} }) {
  if (!messages.length) return <p>No messages yet.</p>

  const studentLookup = Object.fromEntries(students.map((student) => [student.id, student.name]))
  const teacherLookup = Object.fromEntries(teachers.map((teacher) => [teacher.id, teacher.name]))

  return (
    <table className="table">
      <thead>
        <tr>
          <th>ID</th>
          <th>Recipient</th>
          <th>Subject</th>
          <th>Sent At</th>
          <th></th>
        </tr>
      </thead>
      <tbody>
        {messages.map((message) => {
          const recipient =
            message.recipientType === 'teacher'
              ? teacherLookup[message.recipientId] || 'Unknown Teacher'
              : studentLookup[message.recipientId] || 'Unknown Student'

          return (
            <tr key={message.id}>
              <td>{message.id}</td>
              <td>{recipient}</td>
              <td>{message.subject}</td>
              <td>{new Date(message.sentAt).toLocaleString()}</td>
              <td>
                <button onClick={() => onEdit(message)}>Edit</button>{' '}
                <button onClick={() => onDelete(message.id)}>Delete</button>
              </td>
            </tr>
          )
        })}
      </tbody>
    </table>
  )
}
