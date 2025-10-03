import React, { useEffect, useState } from 'react'
import api from '../lib/api'


type Trx = {
id: string; numero: string; tipo: 'TRANSFERENCIA'|'RECARGA'|'FACTURA'; destino: string; valor: number;
observaciones?: string; estado: 'PENDIENTE'|'APROBADA'|'RECHAZADA'; soporteUrl?: string; createdAt: string;
user?: { name: string; email: string }
}


const DashboardAdmin: React.FC = () => {
const [data, setData] = useState<Trx[]>([])
const [loading, setLoading] = useState(true)
const [actionLoadingId, setActionLoadingId] = useState<string | null>(null)
const [soporte, setSoporte] = useState<string>('')


async function load() {
setLoading(true)
const res = await api.get('/transactions')
setData(res.data)
setLoading(false)
}


async function changeStatus(id: string, estado: 'APROBADA'|'RECHAZADA') {
setActionLoadingId(id)
try {
await api.patch(`/transactions/${id}/status?estado=${estado}`, { soporteUrl: soporte || undefined })
setSoporte('')
await load()
} finally { setActionLoadingId(null) }
}


useEffect(() => { load() }, [])


return (
<div className="mx-auto max-w-7xl p-4 space-y-6">
<div className="card">
<h2 className="text-xl font-semibold mb-4">Todas las transacciones</h2>
{loading ? 'Cargando…' : (
<div className="overflow-x-auto">
<table className="min-w-full text-sm">
<thead>
<tr className="text-left border-b">
<th className="py-2">Usuario</th><th>N°</th><th>Tipo</th><th>Destino</th> <th>Observaciones</th> <th>Valor</th><th>Estado</th><th>Soporte</th><th>Acciones</th>
</tr>
</thead>
<tbody>
{data.map(t => (
<tr key={t.id} className="border-b last:border-0 align-top">
<td className="py-2">{t.user?.name}<div className="text-xs text-gray-500">{t.user?.email}</div></td>
<td>{t.numero}</td>
<td>{t.tipo}</td>
<td>{t.destino}</td>
<td>{t.observaciones || '-'}</td>  
<td>${t.valor.toLocaleString()}</td>
<td>
<span className={`px-2 py-1 rounded text-xs ${t.estado==='APROBADA'?'bg-green-100 text-green-700':t.estado==='RECHAZADA'?'bg-red-100 text-red-700':'bg-yellow-100 text-yellow-700'}`}>{t.estado}</span>
</td>
<td>{t.soporteUrl ? <a className="text-indigo-600" href={t.soporteUrl} target="_blank">Ver</a> : '-'}</td>
<td className="space-y-2">
<input className="input" placeholder="URL del soporte (opcional)" value={soporte} onChange={e=>setSoporte(e.target.value)} />
<div className="flex gap-2">
<button className="btn" disabled={actionLoadingId===t.id} onClick={()=>changeStatus(t.id,'APROBADA')}>{actionLoadingId===t.id?'…':'Aprobar'}</button>
<button className="btn" disabled={actionLoadingId===t.id} onClick={()=>changeStatus(t.id,'RECHAZADA')}>{actionLoadingId===t.id?'…':'Rechazar'}</button>
</div>
</td>
</tr>
))}
</tbody>
</table>
</div>
)}
</div>
</div>
)
}


export default DashboardAdmin