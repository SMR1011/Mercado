import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Search, Filter, Star, ShoppingCart } from 'lucide-react'
import { products, categories } from '../data/products'
import './Productos.css'

const Productos = ({ addToCart }) => {
  const [filteredProducts, setFilteredProducts] = useState(products)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('Todos')
  const [sortBy, setSortBy] = useState('name')
  const [priceRange, setPriceRange] = useState({ min: 0, max: 50 })

  useEffect(() => {
    let filtered = products

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    // Filter by category
    if (selectedCategory !== 'Todos') {
      filtered = filtered.filter(product => product.category === selectedCategory)
    }

    // Filter by price range
    filtered = filtered.filter(product => 
      product.price >= priceRange.min && product.price <= priceRange.max
    )

    // Sort products
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'name':
          return a.name.localeCompare(b.name)
        case 'price-low':
          return a.price - b.price
        case 'price-high':
          return b.price - a.price
        case 'category':
          return a.category.localeCompare(b.category)
        default:
          return 0
      }
    })

    setFilteredProducts(filtered)
  }, [searchTerm, selectedCategory, sortBy, priceRange])

  return (
    <div className="productos-page">
      {/* Hero Section */}
      <div className="productos-hero">
        <div className="hero-content">
          <h1>Nuestros Productos</h1>
          <p>Descubre nuestra amplia selección de productos frescos y de calidad</p>
        </div>
      </div>

      {/* Advanced Filters */}
      <div className="productos-advanced-filters">
        <div className="productos-filters-container">
          <div className="productos-search-section">
            <div className="productos-search-box">
              <Search size={20} />
              <input
                type="text"
                placeholder="Buscar productos..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          <div className="productos-filter-controls">
            <div className="productos-filter-group">
              <label>Categoría:</label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
              >
                {categories.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
            </div>

            <div className="productos-filter-group">
              <label>Ordenar por:</label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="name">Nombre</option>
                <option value="price-low">Precio: Menor a Mayor</option>
                <option value="price-high">Precio: Mayor a Menor</option>
                <option value="category">Categoría</option>
              </select>
            </div>

            <div className="productos-filter-group">
              <label>Rango de Precio:</label>
              <div className="productos-price-range">
                <input
                  type="number"
                  placeholder="Min"
                  value={priceRange.min}
                  onChange={(e) => setPriceRange(prev => ({ ...prev, min: parseFloat(e.target.value) || 0 }))}
                />
                <span>-</span>
                <input
                  type="number"
                  placeholder="Max"
                  value={priceRange.max}
                  onChange={(e) => setPriceRange(prev => ({ ...prev, max: parseFloat(e.target.value) || 50 }))}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Results Info */}
      <div className="productos-results-info">
        <p>Mostrando {filteredProducts.length} de {products.length} productos</p>
      </div>

      {/* Products Grid */}
      <div className="productos-container">
        <div className="productos-grid">
          {filteredProducts.map(product => (
            <div key={product.id} className="productos-product-card">
              <div className="productos-product-image">
                <img src={product.image} alt={product.name} />
                <div className="productos-product-overlay">
                  <Link to={`/product/${product.id}`} className="productos-view-details">
                    Ver Detalles
                  </Link>
                </div>
              </div>
              <div className="productos-product-info">
                <div className="productos-product-category">{product.category}</div>
                <h3 className="productos-product-name">{product.name}</h3>
                <p className="productos-product-description">{product.description}</p>
                
                <div className="productos-product-rating">
                  <div className="productos-stars">
                    {[1, 2, 3, 4, 5].map(star => (
                      <Star key={star} size={16} className="productos-star" fill="currentColor" />
                    ))}
                  </div>
                  <span className="productos-rating-text">(4.5)</span>
                </div>

                <div className="productos-product-price">
                  <span className="productos-price">${product.price.toFixed(2)}</span>
                  <span className="productos-unit">/ {product.unit}</span>
                </div>

                <div className="productos-product-stock">
                  Stock: {product.stock} {product.unit}
                </div>

                <button
                  className="productos-add-to-cart-btn"
                  onClick={() => addToCart(product)}
                >
                  <ShoppingCart size={16} />
                  Agregar al Carrito
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="productos-no-results">
            <h3>No se encontraron productos</h3>
            <p>Intenta ajustar los filtros de búsqueda</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default Productos
