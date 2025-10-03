import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'


const Login: React.FC = () => {
const { login } = useAuth()
const nav = useNavigate()
const [email, setEmail] = useState('')
const [password, setPassword] = useState('')
const [loading, setLoading] = useState(false)
const [error, setError] = useState('')


async function onSubmit(e: React.FormEvent) {
e.preventDefault()
setLoading(true)
setError('')
try {
await login(email, password)
nav('/')
} catch (err: any) {
setError(err?.response?.data?.message || 'Error al iniciar sesión')
} finally { setLoading(false) }
}


return (
<div className="mx-auto max-w-md mt-10 card">
<h1 className="text-2xl font-bold mb-4">Ingresar</h1>
{error && <div className="mb-3 text-red-600 text-sm">{error}</div>}
<form onSubmit={onSubmit} className="space-y-3">
<input className="input" type="email" placeholder="Correo" value={email} onChange={e=>setEmail(e.target.value)} required />
<input className="input" type="password" placeholder="Contraseña" value={password} onChange={e=>setPassword(e.target.value)} required />
<button className=" btn btn-primary w-full text-center" disabled={loading}>{loading ? 'Ingresando…' : 'Entrar'}</button>
</form>
<p className="mt-4 text-sm">¿No tienes cuenta? <Link to="/register" className="text-indigo-600">Regístrate</Link></p>
</div>
)
}


export default Login