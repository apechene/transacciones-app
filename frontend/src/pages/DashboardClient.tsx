import React, { useEffect, useState } from 'react'
import api from '../lib/api'
import TransactionForm from './TransactionForm'


type Trx = {
id: string; numero: string; tipo: 'TRANSFERENCIA'|'RECARGA'|'FACTURA'; destino: string; valor: number;
observaciones?: string; estado: 'PENDIENTE'|'APROBADA'|'RECHAZADA'; soporteUrl?: string; createdAt: string
}


const DashboardClient: React.FC = () => {
const [data, setData] = useState<Trx[]>([])
const [loading, setLoading] = useState(true)


async function load() {
setLoading(true)
const res = await api.get('/transactions/mine')
setData(res.data)
setLoading(false)
}


useEffect(() => { load() }, [])

async function downloadExcel() {
  const res = await api.get('/transactions/export/excel', { responseType: 'blob' });
  const url = window.URL.createObjectURL(new Blob([res.data]));
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', 'transacciones.xlsx');
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

return (
<div className="mx-auto max-w-6xl p-4 space-y-6">
<TransactionForm onCreated={load} />
<div className="card">
<h2 className="text-xl font-semibold mb-4">Mis transacciones</h2>
{loading ? 'Cargando…' : (
<div className="overflow-x-auto">
<table className="min-w-full text-sm">
<thead>
<tr className="text-left border-b">
<th className="py-2">N°</th><th>Tipo</th><th>Destino</th><th>Valor</th><th>Estado</th><th>Soporte</th><th>Fecha</th>
</tr>
</thead>
<tbody>
{data.map(t => (
<tr key={t.id} className="border-b last:border-0">
<td className="py-2">{t.numero}</td>
<td>{t.tipo}</td>
<td>{t.destino}</td>
<td>${t.valor.toLocaleString()}</td>
<td>
<span className={`px-2 py-1 rounded text-xs ${t.estado==='APROBADA'?'bg-green-100 text-green-700':t.estado==='RECHAZADA'?'bg-red-100 text-red-700':'bg-yellow-100 text-yellow-700'}`}>{t.estado}</span>
</td>
<td>{t.soporteUrl ? <a className="text-indigo-600" href={t.soporteUrl} target="_blank">Ver</a> : '-'}</td>
<td>{new Date(t.createdAt).toLocaleString()}</td>
</tr>
))}
</tbody>
</table>
</div>
)}
</div>
<button className="btn" onClick={downloadExcel}>Exportar a Excel</button>
</div>
)
}


export default DashboardClient