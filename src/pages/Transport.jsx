import React, { useEffect, useState } from 'react'
import { getTransports, saveTransports, seedTransports } from '../store/localStore'
import TransportList from '../components/TransportList'
import TransportForm from '../components/TransportForm'

export default function Transport() {
  const [transports, setTransports] = useState([])
  const [editing, setEditing] = useState(null)

  useEffect(() => {
    const data = seedTransports()
    setTransports(data)
  }, [])

  function handleSave(transport) {
    let next
    if (transport.id) {
      next = transports.map((item) => (item.id === transport.id ? transport : item))
    } else {
      const id = transports.length ? Math.max(...transports.map((item) => item.id)) + 1 : 1
      next = [...transports, { ...transport, id }]
    }
    setTransports(next)
    saveTransports(next)
    setEditing(null)
  }

  function handleDelete(id) {
    const next = transports.filter((item) => item.id !== id)
    setTransports(next)
    saveTransports(next)
  }

  return (
    <div>
      <h2>Transport Management</h2>
      <p>Manage route vehicles, drivers and transport capacity.</p>
      <TransportList transports={transports} onEdit={setEditing} onDelete={handleDelete} />
      <h3>{editing ? 'Edit Transport Route' : 'Add Transport Route'}</h3>
      <TransportForm transport={editing} onSave={handleSave} onCancel={() => setEditing(null)} />
    </div>
  )
}
