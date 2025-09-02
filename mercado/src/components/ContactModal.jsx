import { useState } from 'react'
import { X, Send, Phone, Mail, MapPin } from 'lucide-react'
import './ContactModal.css'

const ContactModal = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Aquí se enviaría el formulario
    alert('¡Gracias por contactarnos! Te responderemos pronto.')
    setFormData({ name: '', email: '', phone: '', message: '' })
    onClose()
  }

  if (!isOpen) return null

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>
          <X size={24} />
        </button>

        <div className="modal-header">
          <h2>Contáctanos</h2>
          <p>¿Tienes alguna pregunta? ¡Estamos aquí para ayudarte!</p>
        </div>

        <div className="modal-body">
          <div className="contact-info-section">
            <div className="contact-info-item">
              <Phone size={20} />
              <div>
                <h4>Teléfono</h4>
                <p>+1 234 567 890</p>
              </div>
            </div>
            <div className="contact-info-item">
              <Mail size={20} />
              <div>
                <h4>Email</h4>
                <p>info@mercadofresco.com</p>
              </div>
            </div>
            <div className="contact-info-item">
              <MapPin size={20} />
              <div>
                <h4>Dirección</h4>
                <p>Av. Principal 123, Ciudad</p>
              </div>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Nombre completo</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="Tu nombre completo"
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="tu@email.com"
              />
            </div>

            <div className="form-group">
              <label htmlFor="phone">Teléfono</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="+1 234 567 890"
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Mensaje</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows="4"
                placeholder="Cuéntanos cómo podemos ayudarte..."
              />
            </div>

            <button type="submit" className="submit-button">
              <Send size={18} />
              Enviar Mensaje
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default ContactModal
