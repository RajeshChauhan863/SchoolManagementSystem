const STUDENT_KEY = 'sms_students_v1'

export function getStudents() {
  try {
    return JSON.parse(localStorage.getItem(STUDENT_KEY) || '[]')
  } catch (e) {
    return []
  }
}

export function saveStudents(students) {
  localStorage.setItem(STUDENT_KEY, JSON.stringify(students))
}

export function seedStudents() {
  if (!localStorage.getItem(STUDENT_KEY)) {
    const initial = [
      { id: 1, name: 'Alice Johnson', age: 14, grade: '8' },
      { id: 2, name: 'Bob Smith', age: 13, grade: '7' },
    ]
    saveStudents(initial)
    return initial
  }
  return getStudents()
}

const TEACHER_KEY = 'sms_teachers_v1'

export function getTeachers() {
  try {
    return JSON.parse(localStorage.getItem(TEACHER_KEY) || '[]')
  } catch (e) {
    return []
  }
}

export function saveTeachers(teachers) {
  localStorage.setItem(TEACHER_KEY, JSON.stringify(teachers))
}

export function seedTeachers() {
  if (!localStorage.getItem(TEACHER_KEY)) {
    const initial = [
      { id: 1, name: 'Maria Lopez', subject: 'Mathematics', email: 'maria.lopez@example.com' },
      { id: 2, name: 'David Chen', subject: 'Science', email: 'david.chen@example.com' },
    ]
    saveTeachers(initial)
    return initial
  }
  return getTeachers()
}

const BOOK_KEY = 'sms_books_v1'

export function getBooks() {
  try {
    return JSON.parse(localStorage.getItem(BOOK_KEY) || '[]')
  } catch (e) {
    return []
  }
}

export function saveBooks(books) {
  localStorage.setItem(BOOK_KEY, JSON.stringify(books))
}

export function seedBooks() {
  if (!localStorage.getItem(BOOK_KEY)) {
    const initial = [
      { id: 1, title: '1984', author: 'George Orwell', isbn: '9780451524935', status: 'available', borrowerType: 'student', borrowerId: null },
      { id: 2, title: 'To Kill a Mockingbird', author: 'Harper Lee', isbn: '9780061120084', status: 'borrowed', borrowerType: 'student', borrowerId: 1 },
    ]
    saveBooks(initial)
    return initial
  }
  return getBooks()
}

const TRANSPORT_KEY = 'sms_transport_v1'

export function getTransports() {
  try {
    return JSON.parse(localStorage.getItem(TRANSPORT_KEY) || '[]')
  } catch (e) {
    return []
  }
}

export function saveTransports(transports) {
  localStorage.setItem(TRANSPORT_KEY, JSON.stringify(transports))
}

export function seedTransports() {
  if (!localStorage.getItem(TRANSPORT_KEY)) {
    const initial = [
      { id: 1, vehicleNumber: 'BUS-001', routeName: 'North Loop', driverName: 'James Ford', capacity: 40, status: 'active' },
      { id: 2, vehicleNumber: 'BUS-002', routeName: 'South Loop', driverName: 'Aisha Patel', capacity: 38, status: 'inactive' },
    ]
    saveTransports(initial)
    return initial
  }
  return getTransports()
}

const FEE_KEY = 'sms_fees_v1'

export function getFees() {
  try {
    return JSON.parse(localStorage.getItem(FEE_KEY) || '[]')
  } catch (e) {
    return []
  }
}

export function saveFees(fees) {
  localStorage.setItem(FEE_KEY, JSON.stringify(fees))
}

export function seedFees() {
  if (!localStorage.getItem(FEE_KEY)) {
    const initial = [
      { id: 1, student: 'Alice Johnson', amount: 150.0, dueDate: '2026-06-01', status: 'unpaid' },
      { id: 2, student: 'Bob Smith', amount: 150.0, dueDate: '2026-06-01', status: 'paid' },
    ]
    saveFees(initial)
    return initial
  }
  return getFees()
}

const EXAM_KEY = 'sms_exams_v1'

export function getExams() {
  try {
    return JSON.parse(localStorage.getItem(EXAM_KEY) || '[]')
  } catch (e) {
    return []
  }
}

export function saveExams(exams) {
  localStorage.setItem(EXAM_KEY, JSON.stringify(exams))
}

export function seedExams() {
  if (!localStorage.getItem(EXAM_KEY)) {
    const initial = [
      { id: 1, title: 'Midterm Math', date: '2026-06-10', subject: 'Mathematics', totalMarks: 100, passingMarks: 40 },
      { id: 2, title: 'Science Finals', date: '2026-06-17', subject: 'Science', totalMarks: 100, passingMarks: 40 },
    ]
    saveExams(initial)
    return initial
  }
  return getExams()
}
const MESSAGE_KEY = 'sms_messages_v1'

export function getMessages() {
  try {
    return JSON.parse(localStorage.getItem(MESSAGE_KEY) || '[]')
  } catch (e) {
    return []
  }
}

export function saveMessages(messages) {
  localStorage.setItem(MESSAGE_KEY, JSON.stringify(messages))
}

export function seedMessages() {
  if (!localStorage.getItem(MESSAGE_KEY)) {
    const initial = [
      { id: 1, recipientType: 'student', recipientId: 1, subject: 'Welcome', body: 'Welcome back to class!', sentAt: new Date().toISOString() },
      { id: 2, recipientType: 'teacher', recipientId: 1, subject: 'Staff Meeting', body: 'Please attend the meeting at 3 PM.', sentAt: new Date().toISOString() },
    ]
    saveMessages(initial)
    return initial
  }
  return getMessages()
}
const RESULT_KEY = 'sms_results_v1'

export function getResults() {
  try {
    return JSON.parse(localStorage.getItem(RESULT_KEY) || '[]')
  } catch (e) {
    return []
  }
}

export function saveResults(results) {
  localStorage.setItem(RESULT_KEY, JSON.stringify(results))
}

export function seedResults() {
  if (!localStorage.getItem(RESULT_KEY)) {
    const initial = [
      { id: 1, studentId: 1, examId: 1, score: 82, remarks: 'Good work' },
      { id: 2, studentId: 2, examId: 2, score: 74, remarks: 'Solid effort' },
    ]
    saveResults(initial)
    return initial
  }
  return getResults()
}

const TIMETABLE_KEY = 'sms_timetable_v1'

export function getTimetable() {
  try {
    return JSON.parse(localStorage.getItem(TIMETABLE_KEY) || '[]')
  } catch (e) {
    return []
  }
}

export function saveTimetable(entries) {
  localStorage.setItem(TIMETABLE_KEY, JSON.stringify(entries))
}

export function seedTimetable() {
  if (!localStorage.getItem(TIMETABLE_KEY)) {
    const initial = [
      { id: 1, day: 'Monday', startTime: '08:00', endTime: '09:00', subject: 'Math', teacher: 'Maria Lopez', room: '201' },
      { id: 2, day: 'Monday', startTime: '09:10', endTime: '10:10', subject: 'Science', teacher: 'David Chen', room: '202' },
    ]
    saveTimetable(initial)
    return initial
  }
  return getTimetable()
}

const ATTENDANCE_KEY = 'sms_attendance_v1'

export function getAttendance() {
  try {
    return JSON.parse(localStorage.getItem(ATTENDANCE_KEY) || '[]')
  } catch (e) {
    return []
  }
}

export function getAttendanceForDate(date) {
  return getAttendance().find((record) => record.date === date) || null
}

export function saveAttendance(attendance) {
  const existing = getAttendance().filter((record) => record.date !== attendance.date)
  localStorage.setItem(ATTENDANCE_KEY, JSON.stringify([...existing, attendance]))
}
