import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Star, ShoppingCart, Percent, Clock } from 'lucide-react'
import { products } from '../data/products'
import './Ofertas.css'

const Ofertas = ({ addToCart }) => {
  const [offers, setOffers] = useState([])

  useEffect(() => {
    // Simulate offers by adding discount data to some products
    const offersData = products.slice(0, 8).map((product, index) => ({
      ...product,
      originalPrice: product.price,
      discount: Math.floor(Math.random() * 30) + 10, // 10-40% discount
      endDate: new Date(Date.now() + (Math.random() * 7 + 1) * 24 * 60 * 60 * 1000), // 1-8 days from now
      isHot: index < 3, // First 3 are hot offers
      isNew: index >= 3 && index < 6 // Next 3 are new offers
    }))
    
    setOffers(offersData)
  }, [])

  const calculateDiscountedPrice = (originalPrice, discount) => {
    return originalPrice * (1 - discount / 100)
  }

  const formatTimeLeft = (endDate) => {
    const now = new Date()
    const diff = endDate - now
    
    if (diff <= 0) return 'Oferta terminada'
    
    const days = Math.floor(diff / (1000 * 60 * 60 * 24))
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
    
    if (days > 0) return `${days}d ${hours}h`
    return `${hours}h`
  }

  return (
    <div className="ofertas-page">
      {/* Hero Section */}
      <div className="ofertas-hero">
        <div className="hero-content">
          <h1>Ofertas Especiales</h1>
          <p>¡Aprovecha nuestros descuentos exclusivos por tiempo limitado!</p>
          <div className="hero-badges">
            <span className="badge hot">🔥 Ofertas Calientes</span>
            <span className="badge new">🆕 Nuevas Ofertas</span>
          </div>
        </div>
      </div>

      {/* Hot Offers Section */}
      <div className="offers-section">
        <div className="section-header">
          <h2>🔥 Ofertas Calientes</h2>
          <p>Las ofertas más populares que no te puedes perder</p>
        </div>
        
        <div className="offers-grid">
          {offers.filter(offer => offer.isHot).map(offer => (
            <div key={offer.id} className="offer-card hot-offer">
              <div className="offer-badge">
                <Percent size={16} />
                -{offer.discount}%
              </div>
              
              <div className="offer-image">
                <img src={offer.image} alt={offer.name} />
                <div className="offer-overlay">
                  <Link to={`/product/${offer.id}`} className="view-details">
                    Ver Detalles
                  </Link>
                </div>
              </div>
              
              <div className="offer-info">
                <div className="offer-category">{offer.category}</div>
                <h3 className="offer-name">{offer.name}</h3>
                <p className="offer-description">{offer.description}</p>
                
                <div className="offer-rating">
                  <div className="stars">
                    {[1, 2, 3, 4, 5].map(star => (
                      <Star key={star} size={16} className="star" fill="currentColor" />
                    ))}
                  </div>
                  <span className="rating-text">(4.5)</span>
                </div>

                <div className="offer-pricing">
                  <div className="price-container">
                    <span className="current-price">
                      ${calculateDiscountedPrice(offer.originalPrice, offer.discount).toFixed(2)}
                    </span>
                    <span className="original-price">
                      ${offer.originalPrice.toFixed(2)}
                    </span>
                  </div>
                  <span className="unit">/ {offer.unit}</span>
                </div>

                <div className="offer-timer">
                  <Clock size={14} />
                  <span>Termina en: {formatTimeLeft(offer.endDate)}</span>
                </div>

                <div className="offer-stock">
                  Stock: {offer.stock} {offer.unit}
                </div>

                <button
                  className="add-to-cart-btn"
                  onClick={() => addToCart(offer, 1, calculateDiscountedPrice(offer.originalPrice, offer.discount))}
                >
                  <ShoppingCart size={16} />
                  Agregar al Carrito
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* New Offers Section */}
      <div className="offers-section">
        <div className="section-header">
          <h2>🆕 Nuevas Ofertas</h2>
          <p>Descubre las últimas ofertas que hemos agregado</p>
        </div>
        
        <div className="offers-grid">
          {offers.filter(offer => offer.isNew).map(offer => (
            <div key={offer.id} className="offer-card new-offer">
              <div className="offer-badge new">
                <Percent size={16} />
                -{offer.discount}%
              </div>
              
              <div className="offer-image">
                <img src={offer.image} alt={offer.name} />
                <div className="offer-overlay">
                  <Link to={`/product/${offer.id}`} className="view-details">
                    Ver Detalles
                  </Link>
                </div>
              </div>
              
              <div className="offer-info">
                <div className="offer-category">{offer.category}</div>
                <h3 className="offer-name">{offer.name}</h3>
                <p className="offer-description">{offer.description}</p>
                
                <div className="offer-rating">
                  <div className="stars">
                    {[1, 2, 3, 4, 5].map(star => (
                      <Star key={star} size={16} className="star" fill="currentColor" />
                    ))}
                  </div>
                  <span className="rating-text">(4.5)</span>
                </div>

                <div className="offer-pricing">
                  <div className="price-container">
                    <span className="current-price">
                      ${calculateDiscountedPrice(offer.originalPrice, offer.discount).toFixed(2)}
                    </span>
                    <span className="original-price">
                      ${offer.originalPrice.toFixed(2)}
                    </span>
                  </div>
                  <span className="unit">/ {offer.unit}</span>
                </div>

                <div className="offer-timer">
                  <Clock size={14} />
                  <span>Termina en: {formatTimeLeft(offer.endDate)}</span>
                </div>

                <div className="offer-stock">
                  Stock: {offer.stock} {offer.unit}
                </div>

                <button
                  className="add-to-cart-btn"
                  onClick={() => addToCart(offer, 1, calculateDiscountedPrice(offer.originalPrice, offer.discount))}
                >
                  <ShoppingCart size={16} />
                  Agregar al Carrito
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* All Offers Section */}
      <div className="offers-section">
        <div className="section-header">
          <h2>📋 Todas las Ofertas</h2>
          <p>Explora todas nuestras ofertas disponibles</p>
        </div>
        
        <div className="offers-grid">
          {offers.map(offer => (
            <div key={offer.id} className="offer-card">
              <div className="offer-badge">
                <Percent size={16} />
                -{offer.discount}%
              </div>
              
              <div className="offer-image">
                <img src={offer.image} alt={offer.name} />
                <div className="offer-overlay">
                  <Link to={`/product/${offer.id}`} className="view-details">
                    Ver Detalles
                  </Link>
                </div>
              </div>
              
              <div className="offer-info">
                <div className="offer-category">{offer.category}</div>
                <h3 className="offer-name">{offer.name}</h3>
                <p className="offer-description">{offer.description}</p>
                
                <div className="offer-rating">
                  <div className="stars">
                    {[1, 2, 3, 4, 5].map(star => (
                      <Star key={star} size={16} className="star" fill="currentColor" />
                    ))}
                  </div>
                  <span className="rating-text">(4.5)</span>
                </div>

                <div className="offer-pricing">
                  <div className="price-container">
                    <span className="current-price">
                      ${calculateDiscountedPrice(offer.originalPrice, offer.discount).toFixed(2)}
                    </span>
                    <span className="original-price">
                      ${offer.originalPrice.toFixed(2)}
                    </span>
                  </div>
                  <span className="unit">/ {offer.unit}</span>
                </div>

                <div className="offer-timer">
                  <Clock size={14} />
                  <span>Termina en: {formatTimeLeft(offer.endDate)}</span>
                </div>

                <div className="offer-stock">
                  Stock: {offer.stock} {offer.unit}
                </div>

                <button
                  className="add-to-cart-btn"
                  onClick={() => addToCart(offer, 1, calculateDiscountedPrice(offer.originalPrice, offer.discount))}
                >
                  <ShoppingCart size={16} />
                  Agregar al Carrito
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Newsletter Section */}
      <div className="newsletter-section">
        <div className="newsletter-content">
          <h3>¡No te pierdas ninguna oferta!</h3>
          <p>Suscríbete para recibir notificaciones de nuestras mejores ofertas</p>
          <div className="newsletter-form">
            <input type="email" placeholder="Tu correo electrónico" />
            <button>Suscribirse</button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Ofertas
