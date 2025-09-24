import { useEffect, useState } from 'react'
import { getUsuarios } from '../services/api'
import Card from '../components/Card'

export default function Usuarios() {
  const [usuarios, setUsuarios] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [visibleId, setVisibleId] = useState(null) 

  useEffect(() => {
    let mounted = true
    setLoading(true)
    getUsuarios()
      .then(data => { if(mounted) setUsuarios(data) })
      .catch(err => { if(mounted) setError(err) })
      .finally(() => { if(mounted) setLoading(false) })
    return () => { mounted = false }
  }, [])

  if (loading) return <p>Cargando usuarios...</p>

  return (
    <div>
      <h1>Usuarios</h1>
      {usuarios.map(u => (
        <Card key={u.id} title={u.name}>
          <p><strong>Email:</strong> {u.email}</p>
          <p><strong>Tel:</strong> {u.phone}</p>
          <button onClick={() => setVisibleId(visibleId === u.id ? null : u.id)}>
            {visibleId === u.id ? 'Ocultar detalles' : 'Mostrar detalles'}
          </button>
          {visibleId === u.id && (
            <div style={{ marginTop: 8 }}>
              <p><strong>Dirección:</strong> {u.address.street}, {u.address.city}</p>
              <p><strong>Empresa:</strong> {u.company.name}</p>
            </div>
          )}
        </Card>
      ))}
    </div>
  )
}
