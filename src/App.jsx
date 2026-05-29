import { Routes, Route, NavLink } from 'react-router-dom'
import './App.css'
import Dashboard from './pages/Dashboard'
import Students from './pages/Students'
import Teachers from './pages/Teachers'
import Classes from './pages/Classes'
import Attendance from './pages/Attendance'
import Fees from './pages/Fees'
import Timetable from './pages/Timetable'
import Exams from './pages/Exams'
import Communications from './pages/Communications'
import Results from './pages/Results'
import Transport from './pages/Transport'
import Library from './pages/Library'
import Reports from './pages/Reports'

function App() {
  return (
    <div className="app-shell">
      <header className="app-header">
        <div>
          <h1>School Management</h1>
          <p>Manage students, classes, attendance and more with a polished modern dashboard.</p>
        </div>
      </header>

      <div className="app-layout">
        <aside className="app-sidebar">
          <h2>Navigation</h2>
          <nav>
            <NavLink to="/">Dashboard</NavLink>
            <NavLink to="/students">Students</NavLink>
            <NavLink to="/teachers">Teachers</NavLink>
            <NavLink to="/classes">Classes</NavLink>
            <NavLink to="/attendance">Attendance</NavLink>
            <NavLink to="/fees">Fees</NavLink>
            <NavLink to="/timetable">Timetable</NavLink>
            <NavLink to="/exams">Exams</NavLink>
            <NavLink to="/communications">Communications</NavLink>
            <NavLink to="/results">Results</NavLink>
            <NavLink to="/transport">Transport</NavLink>
            <NavLink to="/library">Library</NavLink>
            <NavLink to="/reports">Reports</NavLink>
          </nav>
        </aside>

        <main className="app-main">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/students" element={<Students />} />
            <Route path="/teachers" element={<Teachers />} />
            <Route path="/classes" element={<Classes />} />
            <Route path="/attendance" element={<Attendance />} />
            <Route path="/fees" element={<Fees />} />
            <Route path="/timetable" element={<Timetable />} />
            <Route path="/exams" element={<Exams />} />
            <Route path="/communications" element={<Communications />} />
            <Route path="/results" element={<Results />} />
            <Route path="/transport" element={<Transport />} />
            <Route path="/library" element={<Library />} />
            <Route path="/reports" element={<Reports />} />
          </Routes>
        </main>
      </div>
    </div>
  )
}

export default App
