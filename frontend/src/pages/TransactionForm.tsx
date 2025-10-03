import React, { useState } from 'react'
import api from '../lib/api'

const TransactionForm: React.FC<{ onCreated?: () => void }> = ({ onCreated }) => {
  const [tipo, setTipo] = useState<'TRANSFERENCIA'|'RECARGA'|'FACTURA'>('TRANSFERENCIA')
  const [destino, setDestino] = useState('')
  const [valor, setValor] = useState<number>(0)
  const [observaciones, setObservaciones] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      await api.post('/transactions', { tipo, destino, valor: Number(valor), observaciones })
      setDestino('')
      setValor(0)
      setObservaciones('')
      onCreated?.()
      alert('Transacción creada')
    } catch (err: any) {
      setError(err?.response?.data?.message || 'Error al crear')
    } finally { setLoading(false) }
  }

  return (
    <div className="card">
      <h2 className="text-xl font-semibold mb-3">Nueva transacción</h2>
      {error && <div className="mb-2 text-red-600 text-sm">{error}</div>}
      <form className="grid grid-cols-1 md:grid-cols-2 gap-3" onSubmit={submit}>
        <select className="input" value={tipo} onChange={e=>setTipo(e.target.value as any)}>
          <option value="TRANSFERENCIA">Transferencia</option>
          <option value="RECARGA">Recarga</option>
          <option value="FACTURA">Factura</option>
        </select>
        <input className="input" placeholder="Destino / Referencia" value={destino} onChange={e=>setDestino(e.target.value)} required />
        <input className="input" type="number" min="1" placeholder="Valor" value={valor} onChange={e=>setValor(parseInt(e.target.value||'0'))} required />
        <textarea className="input md:col-span-2" placeholder="Observaciones (opcional)" value={observaciones} onChange={e=>setObservaciones(e.target.value)} />
        <div className="md:col-span-2 flex justify-end">
          <button className=" btn btn-primary" disabled={loading}>{loading ? 'Guardando…' : 'Crear'}</button>
        </div>
      </form>
    </div>
  )
}

export default TransactionForm
