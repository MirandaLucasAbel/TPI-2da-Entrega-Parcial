import { Link } from 'react-router-dom'

export default function Navbar() {
  return (
    <nav style={{ padding: 12, borderBottom: '1px solid #ddd' }}>
      <Link to="/" style={{ marginRight: 10 }}>Inicio</Link>
      <Link to="/usuarios" style={{ marginRight: 10 }}>Usuarios</Link>
      <Link to="/productos">Productos</Link>
    </nav>
  )
}
