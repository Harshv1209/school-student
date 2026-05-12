import { create } from 'zustand'

const STORAGE_KEY = 'school-student-auth'
const API_BASE_URL = 'http://localhost:4000'

const getInitialState = () => {
  const fallback = { student: null, isAuthenticated: false }
  const stored = localStorage.getItem(STORAGE_KEY)
  if (!stored) return fallback

  try {
    return JSON.parse(stored)
  } catch {
    return fallback
  }
}

export const useStudentAuthStore = create((set) => ({
  ...getInitialState(),
  login: async ({ studentId, password }) => {
    const response = await fetch(`${API_BASE_URL}/api/auth/student/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ studentId, password }),
    })

    const data = await response.json()
    if (!response.ok) {
      return { ok: false, message: data.message || 'Login failed.' }
    }

    const nextState = {
      student: data.student,
      isAuthenticated: true,
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(nextState))
    set(nextState)
    return { ok: true }
  },
  logout: () => {
    const nextState = { student: null, isAuthenticated: false }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(nextState))
    set(nextState)
  },
}))
