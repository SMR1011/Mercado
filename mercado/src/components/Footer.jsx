import { Phone, Mail, MapPin, Clock, Facebook, Instagram, Twitter } from 'lucide-react'
import './Footer.css'

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h3>Mercado Fresco</h3>
          <p>Tu tienda de confianza para productos frescos y de calidad. Ofrecemos la mejor selección de frutas, verduras, carnes y más.</p>
          <div className="social-links">
            <a href="#" className="social-link">
              <Facebook size={20} />
            </a>
            <a href="#" className="social-link">
              <Instagram size={20} />
            </a>
            <a href="#" className="social-link">
              <Twitter size={20} />
            </a>
          </div>
        </div>

        <div className="footer-section">
          <h4>Enlaces Rápidos</h4>
          <ul className="footer-links">
            <li><a href="/">Inicio</a></li>
            <li><a href="/">Productos</a></li>
            <li><a href="/">Ofertas</a></li>
            <li><a href="/">Nosotros</a></li>
            <li><a href="/cart">Carrito</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Categorías</h4>
          <ul className="footer-links">
            <li><a href="/">Frutas</a></li>
            <li><a href="/">Verduras</a></li>
            <li><a href="/">Panadería</a></li>
            <li><a href="/">Lácteos</a></li>
            <li><a href="/">Carnes</a></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Contacto</h4>
          <div className="contact-info">
            <div className="contact-item">
              <MapPin size={16} />
              <span>Av. Principal 123, Ciudad</span>
            </div>
            <div className="contact-item">
              <Phone size={16} />
              <span>+1 234 567 890</span>
            </div>
            <div className="contact-item">
              <Mail size={16} />
              <span>info@mercadofresco.com</span>
            </div>
            <div className="contact-item">
              <Clock size={16} />
              <span>Lun-Sáb: 7:00 - 21:00</span>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-bottom-container">
          <p>&copy; 2024 Mercado Fresco. Todos los derechos reservados.</p>
          <div className="footer-bottom-links">
            <a href="/">Política de Privacidad</a>
            <a href="/">Términos de Servicio</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
