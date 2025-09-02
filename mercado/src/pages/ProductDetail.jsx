import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, ShoppingCart, Star, Minus, Plus, Heart } from 'lucide-react'
import { products } from '../data/products'
import './ProductDetail.css'

const ProductDetail = ({ addToCart }) => {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [quantity, setQuantity] = useState(1)
  const [isFavorite, setIsFavorite] = useState(false)

  useEffect(() => {
    const foundProduct = products.find(p => p.id === parseInt(id))
    setProduct(foundProduct)
  }, [id])

  if (!product) {
    return (
      <div className="product-detail-loading">
        <div className="loading-spinner"></div>
        <p>Cargando producto...</p>
      </div>
    )
  }

  const handleQuantityChange = (newQuantity) => {
    if (newQuantity >= 1 && newQuantity <= product.stock) {
      setQuantity(newQuantity)
    }
  }

  const handleAddToCart = () => {
    addToCart(product, quantity)
  }

  const toggleFavorite = () => {
    setIsFavorite(!isFavorite)
  }

  return (
    <div className="product-detail">
      <div className="product-detail-container">
        {/* Breadcrumb */}
        <div className="breadcrumb">
          <Link to="/" className="breadcrumb-link">
            <ArrowLeft size={16} />
            Volver a productos
          </Link>
        </div>

        <div className="product-detail-content">
          {/* Product Image */}
          <div className="product-image-section">
            <div className="product-image-container">
              <img src={product.image} alt={product.name} />
              <button 
                className={`favorite-btn ${isFavorite ? 'active' : ''}`}
                onClick={toggleFavorite}
              >
                <Heart size={20} />
              </button>
            </div>
          </div>

          {/* Product Info */}
          <div className="product-info-section">
            <div className="product-category">{product.category}</div>
            <h1 className="product-name">{product.name}</h1>
            
            <div className="product-rating">
              <div className="stars">
                {[1, 2, 3, 4, 5].map(star => (
                  <Star key={star} size={20} className="star" />
                ))}
              </div>
              <span className="rating-text">4.5 (128 reseñas)</span>
            </div>

            <div className="product-price">
              <span className="price">${product.price.toFixed(2)}</span>
              <span className="unit">/{product.unit}</span>
            </div>

            <div className="product-description">
              <h3>Descripción</h3>
              <p>{product.description}</p>
            </div>

            <div className="product-stock">
              <span className="stock-label">Stock disponible:</span>
              <span className="stock-value">{product.stock} {product.unit}</span>
            </div>

            {/* Quantity Selector */}
            <div className="quantity-selector">
              <label>Cantidad:</label>
              <div className="quantity-controls">
                <button 
                  className="quantity-btn"
                  onClick={() => handleQuantityChange(quantity - 1)}
                  disabled={quantity <= 1}
                >
                  <Minus size={16} />
                </button>
                <span className="quantity-value">{quantity}</span>
                <button 
                  className="quantity-btn"
                  onClick={() => handleQuantityChange(quantity + 1)}
                  disabled={quantity >= product.stock}
                >
                  <Plus size={16} />
                </button>
              </div>
            </div>

            {/* Total Price */}
            <div className="total-price">
              <span className="total-label">Total:</span>
              <span className="total-value">${(product.price * quantity).toFixed(2)}</span>
            </div>

            {/* Action Buttons */}
            <div className="action-buttons">
              <button 
                className="add-to-cart-btn primary"
                onClick={handleAddToCart}
                disabled={product.stock === 0}
              >
                <ShoppingCart size={20} />
                Agregar al carrito
              </button>
              
              <button 
                className="buy-now-btn"
                disabled={product.stock === 0}
              >
                Comprar ahora
              </button>
            </div>

            {/* Product Features */}
            <div className="product-features">
              <h3>Características</h3>
              <ul>
                <li>✅ Producto fresco y de calidad</li>
                <li>✅ Envío rápido y seguro</li>
                <li>✅ Garantía de satisfacción</li>
                <li>✅ Atención al cliente 24/7</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Related Products */}
        <div className="related-products">
          <h2>Productos relacionados</h2>
          <div className="related-products-grid">
            {products
              .filter(p => p.category === product.category && p.id !== product.id)
              .slice(0, 4)
              .map(relatedProduct => (
                <div key={relatedProduct.id} className="related-product-card">
                  <img src={relatedProduct.image} alt={relatedProduct.name} />
                  <h4>{relatedProduct.name}</h4>
                  <p>${relatedProduct.price.toFixed(2)}</p>
                  <Link to={`/product/${relatedProduct.id}`} className="view-related">
                    Ver producto
                  </Link>
                </div>
              ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductDetail
