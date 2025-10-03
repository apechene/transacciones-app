import React, { createContext, useContext, useEffect, useState } from 'react'
import { getSocket, disconnectSocket } from '../lib/socket'
import api from '../lib/api'

type User = { id: string; name: string; email: string; role: 'ADMIN' | 'CLIENT' }


type AuthContextType = {
user: User | null
token: string | null
login: (email: string, password: string) => Promise<void>
register: (name: string, email: string, password: string) => Promise<void>
logout: () => void
}


const AuthContext = createContext<AuthContextType | undefined>(undefined)


export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
const [user, setUser] = useState<User | null>(null)
const [token, setToken] = useState<string | null>(localStorage.getItem('token'))


useEffect(() => {
const t = localStorage.getItem('token')
if (t) {
api.get('/users/me').then((res) => {
setUser(res.data)
getSocket(res.data.id)?.on('notification', (msg) => {
// Simple notificación nativa del navegador
if ('Notification' in window && Notification.permission === 'granted') {
new Notification('Actualización de transacción', {
body: `Estado: ${msg?.payload?.estado}`,
})
}
// Fallback visual
alert(`Transacción actualizada: ${msg?.payload?.estado}`)
})
}).catch(() => logout())
}
}, [])


async function login(email: string, password: string) {
const { data } = await api.post('/auth/login', { email, password })
localStorage.setItem('token', data.token)
setToken(data.token)
setUser(data.user)
// Solicitar permiso de notificaciones (opcional)
if ('Notification' in window && Notification.permission !== 'granted') {
await Notification.requestPermission()
}
getSocket(data.user.id)
}


async function register(name: string, email: string, password: string) {
const { data } = await api.post('/auth/register', { name, email, password })
localStorage.setItem('token', data.token)
setToken(data.token)
setUser(data.user)
if ('Notification' in window && Notification.permission !== 'granted') {
await Notification.requestPermission()
}
getSocket(data.user.id)
}


function logout() {
localStorage.removeItem('token')
setToken(null)
setUser(null)
disconnectSocket()
}


return (
<AuthContext.Provider value={{ user, token, login, register, logout }}>
{children}
</AuthContext.Provider>
)
}


export function useAuth() {
const ctx = useContext(AuthContext)
if (!ctx) throw new Error('useAuth must be used within AuthProvider')
return ctx
}