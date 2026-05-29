import React, { useEffect, useState } from 'react'

export default function TransportForm({ transport = null, onSave, onCancel }) {
  const [form, setForm] = useState({
    vehicleNumber: '',
    routeName: '',
    driverName: '',
    capacity: '',
    status: 'active',
  })

  useEffect(() => {
    if (transport) {
      setForm({
        vehicleNumber: transport.vehicleNumber || '',
        routeName: transport.routeName || '',
        driverName: transport.driverName || '',
        capacity: transport.capacity ?? '',
        status: transport.status || 'active',
      })
    } else {
      setForm({ vehicleNumber: '', routeName: '', driverName: '', capacity: '', status: 'active' })
    }
  }, [transport])

  function submit(e) {
    e.preventDefault()
    const payload = {
      ...form,
      capacity: Number(form.capacity),
    }
    if (transport && transport.id) payload.id = transport.id
    onSave(payload)
  }

  return (
    <form onSubmit={submit} className="student-form">
      <div>
        <label>Vehicle Number</label>
        <input
          value={form.vehicleNumber}
          onChange={(e) => setForm({ ...form, vehicleNumber: e.target.value })}
          required
        />
      </div>
      <div>
        <label>Route Name</label>
        <input
          value={form.routeName}
          onChange={(e) => setForm({ ...form, routeName: e.target.value })}
          required
        />
      </div>
      <div>
        <label>Driver Name</label>
        <input
          value={form.driverName}
          onChange={(e) => setForm({ ...form, driverName: e.target.value })}
          required
        />
      </div>
      <div>
        <label>Capacity</label>
        <input
          type="number"
          min="1"
          value={form.capacity}
          onChange={(e) => setForm({ ...form, capacity: e.target.value })}
          required
        />
      </div>
      <div>
        <label>Status</label>
        <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </select>
      </div>
      <div>
        <button type="submit">Save</button>
        <button type="button" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </form>
  )
}
