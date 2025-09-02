import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { Search, ShoppingCart, Star, CheckCircle } from 'lucide-react'
import { products, categories } from '../data/products'
import './Home.css'

const Home = ({ addToCart }) => {
  const [filteredProducts, setFilteredProducts] = useState(products)
  const [selectedCategory, setSelectedCategory] = useState('Todos')
  const [searchTerm, setSearchTerm] = useState('')
  const [sortBy, setSortBy] = useState('name')
  const [showAlert, setShowAlert] = useState(false)
  const [alertProduct, setAlertProduct] = useState(null)
  const alertRef = useRef(null)

  useEffect(() => {
    let filtered = products

    // Filtrar por categoría
    if (selectedCategory !== 'Todos') {
      filtered = filtered.filter(product => product.category === selectedCategory)
    }

    // Filtrar por búsqueda
    if (searchTerm) {
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    // Ordenar productos
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'name':
          return a.name.localeCompare(b.name)
        case 'price-low':
          return a.price - b.price
        case 'price-high':
          return b.price - a.price
        default:
          return 0
      }
    })

    setFilteredProducts(filtered)
  }, [selectedCategory, searchTerm, sortBy])

  const showCartAlert = (product) => {
    console.log('=== SHOWING CART ALERT ===')
    console.log('Product:', product)
    
    setAlertProduct(product)
    setShowAlert(true)
    
    // Forzar re-render y mostrar alerta
    setTimeout(() => {
      if (alertRef.current) {
        // Mostrar overlay
        const overlay = document.querySelector('.cart-alert-overlay')
        if (overlay) {
          overlay.style.opacity = '1'
        }
        
        // Mostrar alerta
        alertRef.current.style.opacity = '1'
        alertRef.current.style.visibility = 'visible'
        console.log('Alert should be visible now')
      }
    }, 100)
    
    // Ocultar después de 3 segundos
    setTimeout(() => {
      console.log('=== HIDING ALERT ===')
      if (alertRef.current) {
        // Ocultar overlay
        const overlay = document.querySelector('.cart-alert-overlay')
        if (overlay) {
          overlay.style.opacity = '0'
        }
        
        // Ocultar alerta
        alertRef.current.style.opacity = '0'
        setTimeout(() => {
          setShowAlert(false)
          setAlertProduct(null)
        }, 300)
      }
    }, 3000)
  }

  const handleAddToCart = (product) => {
    console.log('=== ADDING PRODUCT TO CART ===')
    console.log('Product:', product)
    
    // Agregar al carrito
    addToCart(product, 1)
    
    // Mostrar alerta
    showCartAlert(product)
  }

  // Función para dividir las categorías en grupos de 3
  const chunkArray = (array, size) => {
    const chunks = []
    for (let i = 0; i < array.length; i += size) {
      chunks.push(array.slice(i, i + size))
    }
    return chunks
  }

  // Filtrar categorías excluyendo "Todos"
  const displayCategories = categories.filter(cat => cat !== 'Todos')
  const categoryGroups = chunkArray(displayCategories, 3)

  // Función para obtener productos por categoría
  const getProductsByCategory = (category) => {
    return products.filter(product => product.category === category).slice(0, 2)
  }

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Bienvenido a Mercado Fresco</h1>
          <p>Descubre los mejores productos frescos y de calidad para tu hogar</p>
          <div className="hero-buttons">
            <Link to="/productos" className="hero-btn primary">
              Ver Productos
            </Link>
            <Link to="/ofertas" className="hero-btn secondary">
              Ver Ofertas
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="categories-section">
        <div className="container">
          <h2>Nuestras Categorías</h2>
          {categoryGroups.map((group, groupIndex) => (
            <div key={groupIndex} className="category-row">
              {group.map(category => (
                <Link key={category} to={`/productos?category=${category}`} className="category-card">
                  <div className="category-icon">
                    {category === 'Frutas' && '🍎'}
                    {category === 'Verduras' && '🥬'}
                    {category === 'Panadería' && '🥖'}
                    {category === 'Lácteos' && '🥛'}
                    {category === 'Carnes' && '🥩'}
                    {category === 'Pescados' && '🐟'}
                  </div>
                  <h3>{category}</h3>
                  <p>Descubre nuestros productos de {category.toLowerCase()}</p>
                </Link>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* Products by Category */}
      <section className="featured-section">
        <div className="container">
          <h2>Productos por Categoría</h2>
          {displayCategories.map(category => (
            <div key={category} className="category-products-section">
              <h3 className="category-title">{category}</h3>
              <div className="category-products-grid">
                {getProductsByCategory(category).map(product => (
                  <div key={product.id} className="home-product-card">
                    <div className="home-product-image">
                      <img src={product.image} alt={product.name} />
                      <div className="home-product-overlay">
                        <Link to={`/product/${product.id}`} className="home-view-details">
                          Ver detalles
                        </Link>
                      </div>
                    </div>
                    
                    <div className="home-product-info">
                      <div className="home-product-category">{product.category}</div>
                      <h3 className="home-product-name">{product.name}</h3>
                      <p className="home-product-description">{product.description}</p>
                      
                      <div className="home-product-rating">
                        <div className="home-stars">
                          {[1, 2, 3, 4, 5].map(star => (
                            <Star key={star} size={16} className="home-star" />
                          ))}
                        </div>
                        <span className="home-rating-text">(4.5)</span>
                      </div>
                      
                      <div className="home-product-price">
                        <span className="home-price">${product.price.toFixed(2)}</span>
                        <span className="home-unit">/{product.unit}</span>
                      </div>
                      
                      <div className="home-product-stock">
                        Stock: {product.stock} {product.unit}
                      </div>
                      
                      <button
                        className="home-add-to-cart-btn"
                        onClick={() => handleAddToCart(product)}
                      >
                        <ShoppingCart size={18} />
                        Agregar al carrito
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              <div className="view-category-container">
                <Link to={`/productos?category=${category}`} className="view-category-btn">
                  Ver todos los {category.toLowerCase()}
                </Link>
              </div>
            </div>
          ))}
          
          <div className="view-all-container">
            <Link to="/productos" className="view-all-btn">
              Ver Todos los Productos
            </Link>
          </div>
        </div>
      </section>

      {/* Alert de Producto Agregado */}
      {showAlert && (
        <>
          {/* Background Overlay */}
          <div 
            className="cart-alert-overlay"
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              backgroundColor: 'rgba(0, 0, 0, 0.5)',
              zIndex: 999998,
              opacity: 0,
              transition: 'opacity 0.3s ease'
            }}
            onClick={() => {
              if (alertRef.current) {
                alertRef.current.style.opacity = '0'
                alertRef.current.style.visibility = 'hidden'
                setTimeout(() => {
                  setShowAlert(false)
                  setAlertProduct(null)
                }, 300)
              }
            }}
          />
          
          {/* Alert Content */}
          <div 
            ref={alertRef}
            className="cart-alert" 
            style={{ 
              opacity: 0,
              visibility: 'hidden',
              transition: 'opacity 0.3s ease, visibility 0.3s ease',
              position: 'fixed',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              zIndex: 999999
            }}
          >
            <div className="cart-alert-content">
              <CheckCircle size={24} className="cart-alert-icon" />
              <div className="cart-alert-text">
                <h4>¡Producto Agregado!</h4>
                <p>{alertProduct ? alertProduct.name : 'Producto'} se agregó al carrito</p>
              </div>
              <button 
                className="cart-alert-close"
                onClick={() => {
                  if (alertRef.current) {
                    alertRef.current.style.opacity = '0'
                    alertRef.current.style.visibility = 'hidden'
                    setTimeout(() => {
                      setShowAlert(false)
                      setAlertProduct(null)
                    }, 300)
                  }
                }}
              >
                ×
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  )
}

export default Home
