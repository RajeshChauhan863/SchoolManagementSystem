import React from 'react'

export default function FeeList({ fees = [], onEdit = () => {}, onDelete = () => {} }) {
  if (!fees.length) return <p>No fee records yet.</p>

  return (
    <table className="table">
      <thead>
        <tr>
          <th>ID</th>
          <th>Student</th>
          <th>Amount</th>
          <th>Due Date</th>
          <th>Status</th>
          <th></th>
        </tr>
      </thead>
      <tbody>
        {fees.map((fee) => (
          <tr key={fee.id}>
            <td>{fee.id}</td>
            <td>{fee.student}</td>
            <td>${fee.amount.toFixed(2)}</td>
            <td>{fee.dueDate}</td>
            <td>{fee.status}</td>
            <td>
              <button onClick={() => onEdit(fee)}>Edit</button>{' '}
              <button onClick={() => onDelete(fee.id)}>Delete</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
