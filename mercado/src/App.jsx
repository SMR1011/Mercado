import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Productos from './pages/Productos'
import Ofertas from './pages/Ofertas'
import Nosotros from './pages/Nosotros'
import ProductDetail from './pages/ProductDetail'
import Cart from './pages/Cart'
import ContactModal from './components/ContactModal'
import FloatingButton from './components/FloatingButton'
import './App.css'

function App() {
  const [isContactModalOpen, setIsContactModalOpen] = useState(false)
  const [cart, setCart] = useState([])

  const addToCart = (product, quantity = 1, discountedPrice = null) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === product.id)
      
      // Use discounted price if provided, otherwise use original price
      const finalPrice = discountedPrice !== null ? discountedPrice : product.price
      
      if (existingItem) {
        return prevCart.map(item =>
          item.id === product.id
            ? { 
                ...item, 
                quantity: item.quantity + quantity,
                // Keep the better price (lower if it's a discount)
                price: Math.min(item.price, finalPrice),
                // Store original price if this is a discount
                originalPrice: discountedPrice !== null ? product.price : item.originalPrice
              }
            : item
        )
      }
      return [...prevCart, { 
        ...product, 
        quantity,
        price: finalPrice, // Store the discounted price
        originalPrice: discountedPrice !== null ? product.price : undefined // Store original price if discounted
      }]
    })
  }

  const removeFromCart = (productId) => {
    setCart(prevCart => prevCart.filter(item => item.id !== productId))
  }

  const updateQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId)
      return
    }
    setCart(prevCart =>
      prevCart.map(item =>
        item.id === productId ? { ...item, quantity } : item
      )
    )
  }

  const clearCart = () => {
    setCart([])
  }

  const getCartTotal = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0)
  }

  return (
    <Router>
      <div className="App">
        <Navbar cartCount={cart.length} />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home addToCart={addToCart} />} />
            <Route path="/productos" element={<Productos addToCart={addToCart} />} />
            <Route path="/ofertas" element={<Ofertas addToCart={addToCart} />} />
            <Route path="/nosotros" element={<Nosotros />} />
            <Route path="/product/:id" element={<ProductDetail addToCart={addToCart} />} />
            <Route 
              path="/cart" 
              element={
                <Cart 
                  cart={cart} 
                  removeFromCart={removeFromCart} 
                  updateQuantity={updateQuantity}
                  clearCart={clearCart}
                  getCartTotal={getCartTotal}
                />
              } 
            />
          </Routes>
        </main>
        <Footer />
        <FloatingButton onClick={() => setIsContactModalOpen(true)} />
        <ContactModal 
          isOpen={isContactModalOpen} 
          onClose={() => setIsContactModalOpen(false)} 
        />
      </div>
    </Router>
  )
}

export default App
