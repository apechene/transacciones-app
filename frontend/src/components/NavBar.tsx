import React from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'


const NavBar: React.FC = () => {
const { user, logout } = useAuth()
return (
<nav className="bg-white border-b border-gray-200">
<div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
<Link to="/" className="font-bold text-lg">Multiservicios San Roque-GTI</Link>
<div className="flex items-center gap-3">
{user ? (
<>
<span className="text-sm text-gray-500">{user.name} · {user.role}</span>
<button className="btn" onClick={logout}>Salir</button>
</>
) : (
<>
<Link to="/login" className="btn">Ingresar</Link>
{/* <Link to="/register" className="btn btn-primary">Crear cuenta</Link> */}
</>
)}
</div>
</div>
</nav>
)
}


export default NavBar