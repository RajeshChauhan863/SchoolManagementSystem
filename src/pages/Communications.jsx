import React, { useEffect, useState } from 'react'
import { getStudents, getTeachers, getMessages, saveMessages, seedMessages } from '../store/localStore'
import MessageList from '../components/MessageList'
import MessageForm from '../components/MessageForm'

export default function Communications() {
  const [students, setStudents] = useState([])
  const [teachers, setTeachers] = useState([])
  const [messages, setMessages] = useState([])
  const [editing, setEditing] = useState(null)

  useEffect(() => {
    setStudents(getStudents())
    setTeachers(getTeachers())
    setMessages(seedMessages())
  }, [])

  function handleSave(message) {
    let next
    if (message.id) {
      next = messages.map((item) => (item.id === message.id ? message : item))
    } else {
      const id = messages.length ? Math.max(...messages.map((item) => item.id)) + 1 : 1
      next = [...messages, { ...message, id }]
    }
    setMessages(next)
    saveMessages(next)
    setEditing(null)
  }

  function handleDelete(id) {
    const next = messages.filter((item) => item.id !== id)
    setMessages(next)
    saveMessages(next)
  }

  return (
    <div>
      <h2>Communication Portal</h2>
      <p>Send announcements and messages to students or teachers.</p>
      <MessageList messages={messages} students={students} teachers={teachers} onEdit={setEditing} onDelete={handleDelete} />
      <h3>{editing ? 'Edit Message' : 'New Message'}</h3>
      <MessageForm
        message={editing}
        students={students}
        teachers={teachers}
        onSave={handleSave}
        onCancel={() => setEditing(null)}
      />
    </div>
  )
}
