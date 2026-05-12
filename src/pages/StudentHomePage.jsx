import { useNavigate } from 'react-router-dom'
import { useStudentAuthStore } from '../store/studentAuthStore'

function StudentHomePage() {
  const navigate = useNavigate()
  const student = useStudentAuthStore((state) => state.student)
  const logout = useStudentAuthStore((state) => state.logout)

  const onLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <main className="student-portal">
      <header>
        <h1>Student Complaint Portal</h1>
        <p>Welcome {student?.name}. You can now track and submit complaints.</p>
      </header>

      <section className="student-panel">
        <h2>What is ready</h2>
        <ul>
          <li>Student login and protected portal route</li>
          <li>Zustand auth state setup</li>
          <li>Route folder structure for scaling features</li>
        </ul>
      </section>

      <button type="button" onClick={onLogout}>
        Logout
      </button>
    </main>
  )
}

export default StudentHomePage
