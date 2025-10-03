import React from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'


export const Protected: React.FC<{ children: React.ReactNode; role?: 'ADMIN' | 'CLIENT' }>= ({ children, role }) => {
const { user } = useAuth()
if (!user) return <Navigate to="/login" replace />
if (role && user.role !== role) return <Navigate to="/" replace />
return <>{children}</>
}