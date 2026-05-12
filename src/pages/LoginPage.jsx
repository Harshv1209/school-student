import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useStudentAuthStore } from '../store/studentAuthStore'

function LoginPage() {
  const navigate = useNavigate()
  const login = useStudentAuthStore((state) => state.login)
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formData, setFormData] = useState({ admissionNumber: '', dob: '' })

  const onChange = (event) => {
    const { name, value } = event.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const onSubmit = async (event) => {
    event.preventDefault()
    setError('')
    setIsSubmitting(true)

    try {
      const result = await login(formData)
      if (!result.ok) {
        setError(result.message)
        return
      }
      navigate('/portal')
    } catch {
      setError('Unable to connect to server.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <main className="student-auth-layout">
      <section className="student-auth-card">
        <p className="student-eyebrow">EduResolve Student</p>
        <h1>Student Login</h1>
        <p>Access your complaint status and submit new reports.</p>

        <form className="student-form" onSubmit={onSubmit}>
          <label>
            Admission Number
            <input
              name="admissionNumber"
              value={formData.admissionNumber}
              onChange={onChange}
              placeholder="ADM-001"
              required
            />
          </label>
          <label>
            Date of Birth
            <input
              name="dob"
              type="date"
              value={formData.dob}
              onChange={onChange}
              required
            />
          </label>
          {error ? <p className="form-error">{error}</p> : null}
          <button type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Logging in...' : 'Login to Portal'}
          </button>
        </form>
      </section>
    </main>
  )
}

export default LoginPage
