import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'


const Register: React.FC = () => {
const { register } = useAuth()
const nav = useNavigate()
const [name, setName] = useState('')
const [email, setEmail] = useState('')
const [password, setPassword] = useState('')
const [loading, setLoading] = useState(false)
const [error, setError] = useState('')


async function onSubmit(e: React.FormEvent) {
e.preventDefault()
setLoading(true)
setError('')
try {
await register(name, email, password)
nav('/')
} catch (err: any) {
setError(err?.response?.data?.message || 'Error al registrarse')
} finally { setLoading(false) }
}


return (
<div className="mx-auto max-w-md mt-10 card">
<h1 className="text-2xl font-bold mb-4">Crear cuenta</h1>
{error && <div className="mb-3 text-red-600 text-sm">{error}</div>}
<form onSubmit={onSubmit} className="space-y-3">
<input className="input" placeholder="Nombre" value={name} onChange={e=>setName(e.target.value)} required />
<input className="input" type="email" placeholder="Correo" value={email} onChange={e=>setEmail(e.target.value)} required />
<input className="input" type="password" placeholder="Contraseña (min 6)" value={password} onChange={e=>setPassword(e.target.value)} required />
<button className="btn-primary w-full" disabled={loading}>{loading ? 'Creando…' : 'Registrarme'}</button>
</form>
<p className="mt-4 text-sm">¿Ya tienes cuenta? <Link to="/login" className="text-indigo-600">Ingresar</Link></p>
</div>
)
}


export default Register