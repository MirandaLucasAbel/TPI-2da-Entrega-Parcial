import { useEffect, useState } from 'react'
import { getProductos } from '../services/api'
import Card from '../components/Card'

export default function Productos() {
  const [productos, setProductos] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [visibleId, setVisibleId] = useState(null)

  useEffect(() => {
    let mounted = true
    setLoading(true)
    getProductos()
      .then(data => { if(mounted) setProductos(data) })
      .catch(err => { if(mounted) setError(err) })
      .finally(() => { if(mounted) setLoading(false) })
    return () => { mounted = false }
  }, [])

  if (loading) return <p>Cargando productos...</p>
  if (error) return <p>Error al cargar productos</p>
  if (productos.length === 0) return <p>No hay productos</p>

  return (
    <div>
      <h1>Productos</h1>
      {productos.map(p => (
        <Card key={p.id} title={p.title}>
          <p><strong>Precio:</strong> ${p.price}</p>
          <button onClick={() => setVisibleId(visibleId === p.id ? null : p.id)}>
            {visibleId === p.id ? 'Ocultar detalle' : 'Mostrar detalle'}
          </button>
          {visibleId === p.id && (
            <div style={{ marginTop: 8 }}>
              <p>{p.description}</p>
              <img src={p.image} alt={p.title} style={{ maxWidth: 120 }} />
            </div>
          )}
        </Card>
      ))}
    </div>
  )
}
