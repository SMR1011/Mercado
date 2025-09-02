import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Trash2, Minus, Plus, CreditCard, Truck, CheckCircle } from 'lucide-react'
import './Cart.css'

const Cart = ({ cart, removeFromCart, updateQuantity, clearCart, getCartTotal }) => {
  const [isCheckingOut, setIsCheckingOut] = useState(false)
  const [paymentStep, setPaymentStep] = useState(1)
  const [paymentData, setPaymentData] = useState({
    cardNumber: '',
    cardName: '',
    expiry: '',
    cvv: '',
    address: '',
    city: '',
    zipCode: ''
  })

  const handleQuantityChange = (productId, newQuantity) => {
    updateQuantity(productId, newQuantity)
  }

  const handlePaymentChange = (e) => {
    setPaymentData({
      ...paymentData,
      [e.target.name]: e.target.value
    })
  }

  const handleCheckout = () => {
    if (cart.length === 0) return
    setIsCheckingOut(true)
  }

  const handlePaymentSubmit = (e) => {
    e.preventDefault()
    setPaymentStep(2)
    // Simular procesamiento de pago
    setTimeout(() => {
      setPaymentStep(3)
    }, 2000)
  }

  const handleBackToShop = () => {
    setIsCheckingOut(false)
    setPaymentStep(1)
    clearCart()
  }

  if (isCheckingOut) {
    return (
      <div className="checkout-page">
        <div className="checkout-container">
          {paymentStep === 1 && (
            <div className="payment-form-section">
              <h2>Información de Pago</h2>
              <form onSubmit={handlePaymentSubmit} className="payment-form">
                <div className="form-section">
                  <h3>Datos de la Tarjeta</h3>
                  <div className="form-row">
                    <div className="form-group">
                      <label>Número de Tarjeta</label>
                      <input
                        type="text"
                        name="cardNumber"
                        value={paymentData.cardNumber}
                        onChange={handlePaymentChange}
                        placeholder="1234 5678 9012 3456"
                        maxLength="19"
                        required
                      />
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label>Nombre en la Tarjeta</label>
                      <input
                        type="text"
                        name="cardName"
                        value={paymentData.cardName}
                        onChange={handlePaymentChange}
                        placeholder="Juan Pérez"
                        required
                      />
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label>Fecha de Vencimiento</label>
                      <input
                        type="text"
                        name="expiry"
                        value={paymentData.expiry}
                        onChange={handlePaymentChange}
                        placeholder="MM/AA"
                        maxLength="5"
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label>CVV</label>
                      <input
                        type="text"
                        name="cvv"
                        value={paymentData.cvv}
                        onChange={handlePaymentChange}
                        placeholder="123"
                        maxLength="4"
                        required
                      />
                    </div>
                  </div>
                </div>

                <div className="form-section">
                  <h3>Dirección de Envío</h3>
                  <div className="form-row">
                    <div className="form-group">
                      <label>Dirección</label>
                      <input
                        type="text"
                        name="address"
                        value={paymentData.address}
                        onChange={handlePaymentChange}
                        placeholder="Av. Principal 123"
                        required
                      />
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label>Ciudad</label>
                      <input
                        type="text"
                        name="city"
                        value={paymentData.city}
                        onChange={handlePaymentChange}
                        placeholder="Ciudad"
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label>Código Postal</label>
                      <input
                        type="text"
                        name="zipCode"
                        value={paymentData.zipCode}
                        onChange={handlePaymentChange}
                        placeholder="12345"
                        required
                      />
                    </div>
                  </div>
                </div>

                <button type="submit" className="pay-button">
                  <CreditCard size={20} />
                  Pagar ${getCartTotal().toFixed(2)}
                </button>
              </form>
            </div>
          )}

          {paymentStep === 2 && (
            <div className="processing-section">
              <div className="processing-spinner"></div>
              <h2>Procesando Pago...</h2>
              <p>Por favor espera mientras procesamos tu pago</p>
            </div>
          )}

          {paymentStep === 3 && (
            <div className="success-section">
              <CheckCircle size={80} className="success-icon" />
              <h2>¡Pago Exitoso!</h2>
              <p>Tu pedido ha sido procesado correctamente</p>
              <div className="order-summary">
                <h3>Resumen del Pedido</h3>
                <p>Total: ${getCartTotal().toFixed(2)}</p>
                <p>Productos: {cart.length}</p>
              </div>
              <button onClick={handleBackToShop} className="back-to-shop-btn">
                Volver a la Tienda
              </button>
            </div>
          )}

          <div className="order-summary-sidebar">
            <h3>Resumen del Pedido</h3>
            <div className="cart-items-summary">
              {cart.map(item => (
                <div key={item.id} className="summary-item">
                  <img src={item.image} alt={item.name} />
                  <div className="summary-item-info">
                    <h4>{item.name}</h4>
                    <p>Cantidad: {item.quantity}</p>
                    <p>${(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="total-summary">
              <div className="total-row">
                <span>Subtotal:</span>
                <span>${getCartTotal().toFixed(2)}</span>
              </div>
              <div className="total-row">
                <span>Envío:</span>
                <span>Gratis</span>
              </div>
              <div className="total-row total">
                <span>Total:</span>
                <span>${getCartTotal().toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  const getTotalSavings = () => {
    return cart.reduce((total, item) => {
      if (item.originalPrice && item.originalPrice > item.price) {
        return total + ((item.originalPrice - item.price) * item.quantity)
      }
      return total
    }, 0)
  }

  return (
    <div className="cart-page">
      <div className="cart-container">
        <h1>Carrito de Compras</h1>
        
        {cart.length === 0 ? (
          <div className="empty-cart">
            <div className="empty-cart-icon">🛒</div>
            <h2>Tu carrito está vacío</h2>
            <p>Agrega algunos productos para comenzar a comprar</p>
            <Link to="/" className="continue-shopping-btn">
              Continuar Comprando
            </Link>
          </div>
        ) : (
          <>
            {getTotalSavings() > 0 && (
              <div className="cart-savings-banner">
                🎉 ¡Excelente! Estás ahorrando ${getTotalSavings().toFixed(2)} en esta compra
              </div>
            )}
            <div className="cart-content">
              <div className="cart-items">
                {cart.map(item => (
                  <div key={item.id} className={`cart-item ${item.originalPrice && item.originalPrice > item.price ? 'has-discount' : ''}`}>
                    <div className="item-image">
                      <img src={item.image} alt={item.name} />
                    </div>
                    
                    <div className="item-info">
                      <h3>{item.name}</h3>
                      <p className="item-category">{item.category}</p>
                      <div className="item-pricing">
                        {item.originalPrice && item.originalPrice > item.price ? (
                          <>
                            <span className="item-price-discounted">${item.price.toFixed(2)}</span>
                            <span className="item-price-original">${item.originalPrice.toFixed(2)}</span>
                            <span className="item-unit">/ {item.unit}</span>
                          </>
                        ) : (
                          <p className="item-price">${item.price.toFixed(2)} / {item.unit}</p>
                        )}
                      </div>
                    </div>
                    
                    <div className="item-quantity">
                      <button
                        onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                        disabled={item.quantity <= 1}
                        className="quantity-btn"
                      >
                        <Minus size={16} />
                      </button>
                      <span className="quantity-value">{item.quantity}</span>
                      <button
                        onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                        disabled={item.quantity >= item.stock}
                        className="quantity-btn"
                      >
                        <Plus size={16} />
                      </button>
                    </div>
                    
                    <div className="item-total">
                      <span className="total-price">${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                    
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="remove-btn"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                ))}
              </div>
              
              <div className="cart-summary">
                <h3>Resumen del Pedido</h3>
                
                <div className="summary-items">
                  {cart.map(item => (
                    <div key={item.id} className="summary-item">
                      <div className="summary-item-details">
                        <span className="item-name">{item.name} x {item.quantity}</span>
                        {item.originalPrice && item.originalPrice > item.price && (
                          <span className="savings-badge">
                            Ahorras: ${((item.originalPrice - item.price) * item.quantity).toFixed(2)}
                          </span>
                        )}
                      </div>
                      <span className="item-total-price">${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                </div>
                
                <div className="summary-totals">
                  {getTotalSavings() > 0 && (
                    <div className="total-row savings">
                      <span>Total Ahorro:</span>
                      <span className="savings-amount">-${getTotalSavings().toFixed(2)}</span>
                    </div>
                  )}
                  <div className="total-row">
                    <span>Subtotal:</span>
                    <span>${getCartTotal().toFixed(2)}</span>
                  </div>
                  <div className="total-row">
                    <span>Envío:</span>
                    <span>Gratis</span>
                  </div>
                  <div className="total-row total">
                    <span>Total:</span>
                    <span>${getCartTotal().toFixed(2)}</span>
                  </div>
                </div>
                
                <div className="cart-actions">
                  <button onClick={clearCart} className="clear-cart-btn">
                    Vaciar Carrito
                  </button>
                  <button onClick={handleCheckout} className="checkout-btn">
                    <CreditCard size={20} />
                    Proceder al Pago
                  </button>
                </div>
                
                <div className="shipping-info">
                  <Truck size={20} />
                  <div>
                    <h4>Envío Gratis</h4>
                    <p>En pedidos superiores a $50</p>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

export default Cart
