import React from 'react'

export default function TransportList({ transports = [], onEdit = () => {}, onDelete = () => {} }) {
  if (!transports.length) return <p>No transport routes defined yet.</p>

  return (
    <table className="table">
      <thead>
        <tr>
          <th>ID</th>
          <th>Vehicle</th>
          <th>Route</th>
          <th>Driver</th>
          <th>Capacity</th>
          <th>Status</th>
          <th></th>
        </tr>
      </thead>
      <tbody>
        {transports.map((item) => (
          <tr key={item.id}>
            <td>{item.id}</td>
            <td>{item.vehicleNumber}</td>
            <td>{item.routeName}</td>
            <td>{item.driverName}</td>
            <td>{item.capacity}</td>
            <td>{item.status}</td>
            <td>
              <button onClick={() => onEdit(item)}>Edit</button>{' '}
              <button onClick={() => onDelete(item.id)}>Delete</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
