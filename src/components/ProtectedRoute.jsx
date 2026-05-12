import { Navigate } from 'react-router-dom'
import { useStudentAuthStore } from '../store/studentAuthStore'

function ProtectedRoute({ children }) {
  const isAuthenticated = useStudentAuthStore((state) => state.isAuthenticated)

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }

  return children
}

export default ProtectedRoute
