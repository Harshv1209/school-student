import { Navigate, Route, Routes } from 'react-router-dom'
import ProtectedRoute from '../components/ProtectedRoute'
import LoginPage from '../pages/LoginPage'
import StudentHomePage from '../pages/StudentHomePage'
import { useStudentAuthStore } from '../store/studentAuthStore'

function AppRoutes() {
  const isAuthenticated = useStudentAuthStore((state) => state.isAuthenticated)

  return (
    <Routes>
      <Route
        path="/"
        element={<Navigate to={isAuthenticated ? '/portal' : '/login'} replace />}
      />
      <Route path="/login" element={<LoginPage />} />
      <Route
        path="/portal"
        element={
          <ProtectedRoute>
            <StudentHomePage />
          </ProtectedRoute>
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default AppRoutes
