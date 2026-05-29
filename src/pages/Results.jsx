import React, { useEffect, useState } from 'react'
import { getStudents, getExams, getResults, saveResults, seedResults } from '../store/localStore'
import ResultList from '../components/ResultList'
import ResultForm from '../components/ResultForm'

export default function Results() {
  const [students, setStudents] = useState([])
  const [exams, setExams] = useState([])
  const [results, setResults] = useState([])
  const [editing, setEditing] = useState(null)

  useEffect(() => {
    setStudents(getStudents())
    setExams(getExams())
    setResults(seedResults())
  }, [])

  function handleSave(result) {
    let next
    if (result.id) {
      next = results.map((item) => (item.id === result.id ? result : item))
    } else {
      const id = results.length ? Math.max(...results.map((item) => item.id)) + 1 : 1
      next = [...results, { ...result, id }]
    }
    setResults(next)
    saveResults(next)
    setEditing(null)
  }

  function handleDelete(id) {
    const next = results.filter((item) => item.id !== id)
    setResults(next)
    saveResults(next)
  }

  return (
    <div>
      <h2>Results</h2>
      <p>Record student exam results and view pass/fail status.</p>
      <ResultList results={results} students={students} exams={exams} onEdit={setEditing} onDelete={handleDelete} />
      <h3>{editing ? 'Edit Result' : 'Add Result'}</h3>
      <ResultForm result={editing} students={students} exams={exams} onSave={handleSave} onCancel={() => setEditing(null)} />
    </div>
  )
}
