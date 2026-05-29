import React, { useEffect, useState } from 'react'
import { getFees, saveFees, seedFees } from '../store/localStore'
import FeeList from '../components/FeeList'
import FeeForm from '../components/FeeForm'

export default function Fees() {
  const [fees, setFees] = useState([])
  const [editing, setEditing] = useState(null)

  useEffect(() => {
    const data = seedFees()
    setFees(data)
  }, [])

  function handleSave(fee) {
    let next
    if (fee.id) {
      next = fees.map((item) => (item.id === fee.id ? fee : item))
    } else {
      const id = fees.length ? Math.max(...fees.map((item) => item.id)) + 1 : 1
      next = [...fees, { ...fee, id }]
    }
    setFees(next)
    saveFees(next)
    setEditing(null)
  }

  function handleDelete(id) {
    const next = fees.filter((item) => item.id !== id)
    setFees(next)
    saveFees(next)
  }

  return (
    <div>
      <h2>Fee Management</h2>
      <p>Track student fee records and payment status.</p>
      <FeeList fees={fees} onEdit={setEditing} onDelete={handleDelete} />
      <h3>{editing ? 'Edit Fee Record' : 'Add Fee Record'}</h3>
      <FeeForm fee={editing} onSave={handleSave} onCancel={() => setEditing(null)} />
    </div>
  )
}
