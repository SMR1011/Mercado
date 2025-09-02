import { Link } from 'react-router-dom'
import { ShoppingCart, Menu, X } from 'lucide-react'
import { useState } from 'react'
import './Navbar.css'

const Navbar = ({ cartCount }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand">
          <span className="brand-icon">🛒</span>
          <span className="brand-text">Mercado Fresco</span>
        </Link>

        <div className={`navbar-menu ${isMenuOpen ? 'active' : ''}`}>
          <Link to="/" className="nav-link" onClick={() => setIsMenuOpen(false)}>
            Inicio
          </Link>
          <Link to="/productos" className="nav-link" onClick={() => setIsMenuOpen(false)}>
            Productos
          </Link>
          <Link to="/ofertas" className="nav-link" onClick={() => setIsMenuOpen(false)}>
            Ofertas
          </Link>
          <Link to="/nosotros" className="nav-link" onClick={() => setIsMenuOpen(false)}>
            Nosotros
          </Link>
        </div>

        <div className="navbar-actions">
          <Link to="/cart" className="cart-button">
            <ShoppingCart size={20} />
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </Link>
          
          <button className="menu-toggle" onClick={toggleMenu}>
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
