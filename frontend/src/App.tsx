import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/AuthContext'
import NavBar from './components/NavBar'
import { Protected } from './components/Protected'
import Login from './pages/Login'
import Register from './pages/Register'
import DashboardClient from './pages/DashboardClient'
import DashboardAdmin from './pages/DashboardAdmin'


const Home: React.FC = () => {
const { user } = useAuth()
if (!user) return (
<div className="mx-auto max-w-3xl p-6">
<div className="card text-center">
<h1 className="text-2xl font-bold mb-2">Sistema de Transacciones</h1>
<p className="text-gray-600">Registra y gestiona transacciones con aprobación del administrador en tiempo real.</p>
<div className="mt-4 flex justify-center gap-2">
<Link to="/login" className="btn">Ingresar</Link>
<Link to="/register" className="btn btn-primary">Crear cuenta</Link>
</div>
</div>
</div>
)
return user.role === 'ADMIN' ? <DashboardAdmin /> : <DashboardClient />
}


const App: React.FC = () => {
return (
<AuthProvider>
<NavBar />
<Routes>
<Route path="/" element={<Home />} />
<Route path="/login" element={<Login />} />
<Route path="/register" element={<Register />} />
<Route path="/admin" element={<Protected role="ADMIN"><DashboardAdmin /></Protected>} />
<Route path="/cliente" element={<Protected role="CLIENT"><DashboardClient /></Protected>} />
</Routes>
</AuthProvider>
)
}


export default App