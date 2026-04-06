import { createContext, useMemo, useState } from 'react'
import toast from 'react-hot-toast'
import client from '../api/client'

export const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [token, setToken] = useState(localStorage.getItem('cardiocare_token'))
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('cardiocare_user') || 'null'))

  const login = async (payload) => {
    const { data } = await client.post('/auth/login', payload)
    localStorage.setItem('cardiocare_token', data.token)
    localStorage.setItem('cardiocare_user', JSON.stringify(data.user))
    setToken(data.token)
    setUser(data.user)
    toast.success('Login successful')
  }

  const register = async (payload) => {
    const { data } = await client.post('/auth/register', payload)
    localStorage.setItem('cardiocare_token', data.token)
    localStorage.setItem('cardiocare_user', JSON.stringify(data.user))
    setToken(data.token)
    setUser(data.user)
    toast.success('Registration successful')
  }

  const logout = () => {
    localStorage.removeItem('cardiocare_token')
    localStorage.removeItem('cardiocare_user')
    setToken(null)
    setUser(null)
  }

  const value = useMemo(() => ({ token, user, login, register, logout }), [token, user])
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
