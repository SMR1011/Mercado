import { MessageCircle } from 'lucide-react'
import './FloatingButton.css'

const FloatingButton = ({ onClick }) => {
  return (
    <button className="floating-button" onClick={onClick}>
      <MessageCircle size={24} />
      <span className="tooltip">Contáctanos</span>
    </button>
  )
}

export default FloatingButton
