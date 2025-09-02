import { Users, Award, Heart, Truck, Shield, Clock } from 'lucide-react'
import './Nosotros.css'

const Nosotros = () => {
  const teamMembers = [
    {
      id: 1,
      name: "María González",
      position: "Fundadora & CEO",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=300&h=300&fit=crop&crop=face",
      description: "Apasionada por la calidad y el servicio al cliente."
    },
    {
      id: 2,
      name: "Carlos Rodríguez",
      position: "Director de Operaciones",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face",
      description: "Experto en logística y gestión de proveedores."
    },
    {
      id: 3,
      name: "Ana Martínez",
      position: "Jefa de Calidad",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop&crop=face",
      description: "Garantiza la frescura y calidad de todos nuestros productos."
    },
    {
      id: 4,
      name: "Luis Fernández",
      position: "Director de Marketing",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face",
      description: "Crea estrategias innovadoras para conectar con nuestros clientes."
    }
  ]

  const values = [
    {
      icon: <Heart size={24} />,
      title: "Calidad",
      description: "Nos comprometemos a ofrecer solo los mejores productos frescos y de alta calidad."
    },
    {
      icon: <Shield size={24} />,
      title: "Confianza",
      description: "Construimos relaciones duraderas basadas en la transparencia y honestidad."
    },
    {
      icon: <Users size={24} />,
      title: "Comunidad",
      description: "Apoyamos a productores locales y contribuimos al desarrollo de nuestra comunidad."
    },
    {
      icon: <Award size={24} />,
      title: "Excelencia",
      description: "Buscamos constantemente mejorar nuestros procesos y servicios."
    }
  ]

  const stats = [
    { number: "15+", label: "Años de Experiencia" },
    { number: "10,000+", label: "Clientes Satisfechos" },
    { number: "500+", label: "Productos Frescos" },
    { number: "24/7", label: "Soporte al Cliente" }
  ]

  return (
    <div className="nosotros-page">
      {/* Hero Section */}
      <div className="nosotros-hero">
        <div className="hero-content">
          <h1>Sobre Nosotros</h1>
          <p>Tu mercado de confianza desde 2009</p>
        </div>
      </div>

      {/* Story Section */}
      <div className="story-section">
        <div className="container">
          <div className="story-content">
            <div className="story-text">
              <h2>Nuestra Historia</h2>
              <p>
                Fundado en 2009, nuestro mercado nació con una simple misión: 
                conectar a las familias con productos frescos y de calidad, 
                directamente de los productores locales.
              </p>
              <p>
                Lo que comenzó como una pequeña tienda familiar, se ha convertido 
                en un referente de calidad y confianza en la comunidad. 
                Cada día trabajamos para mantener los valores que nos hicieron 
                crecer: honestidad, calidad y servicio al cliente.
              </p>
              <p>
                Hoy, seguimos siendo una empresa familiar que valora las 
                relaciones personales y el compromiso con nuestros clientes 
                y proveedores.
              </p>
            </div>
            <div className="story-image">
              <img 
                src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=500&h=400&fit=crop" 
                alt="Nuestro mercado" 
              />
            </div>
          </div>
        </div>
      </div>

      {/* Values Section */}
      <div className="values-section">
        <div className="container">
          <div className="section-header">
            <h2>Nuestros Valores</h2>
            <p>Los principios que guían cada decisión que tomamos</p>
          </div>
          
          <div className="values-grid">
            {values.map((value, index) => (
              <div key={index} className="value-card">
                <div className="value-icon">
                  {value.icon}
                </div>
                <h3>{value.title}</h3>
                <p>{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="stats-section">
        <div className="container">
          <div className="stats-grid">
            {stats.map((stat, index) => (
              <div key={index} className="stat-item">
                <div className="stat-number">{stat.number}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Team Section */}
      <div className="team-section">
        <div className="container">
          <div className="section-header">
            <h2>Nuestro Equipo</h2>
            <p>Conoce a las personas que hacen posible nuestro éxito</p>
          </div>
          
          <div className="team-grid">
            {teamMembers.map(member => (
              <div key={member.id} className="team-card">
                <div className="member-image">
                  <img src={member.image} alt={member.name} />
                </div>
                <div className="member-info">
                  <h3>{member.name}</h3>
                  <p className="position">{member.position}</p>
                  <p className="description">{member.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Services Section */}
      <div className="services-section">
        <div className="container">
          <div className="section-header">
            <h2>Nuestros Servicios</h2>
            <p>Todo lo que hacemos para brindarte la mejor experiencia</p>
          </div>
          
          <div className="services-grid">
            <div className="service-card">
              <div className="service-icon">
                <Truck size={32} />
              </div>
              <h3>Entrega a Domicilio</h3>
              <p>Llevamos tus productos frescos directamente a tu puerta en menos de 2 horas.</p>
            </div>
            
            <div className="service-card">
              <div className="service-icon">
                <Clock size={32} />
              </div>
              <h3>Horario Extendido</h3>
              <p>Estamos abiertos de lunes a domingo, de 7:00 AM a 10:00 PM.</p>
            </div>
            
            <div className="service-card">
              <div className="service-icon">
                <Shield size={32} />
              </div>
              <h3>Garantía de Calidad</h3>
              <p>Si no estás satisfecho con algún producto, te lo cambiamos sin preguntas.</p>
            </div>
            
            <div className="service-card">
              <div className="service-icon">
                <Heart size={32} />
              </div>
              <h3>Productos Locales</h3>
              <p>Apoyamos a productores locales y ofrecemos productos frescos de temporada.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Mission Section */}
      <div className="mission-section">
        <div className="container">
          <div className="mission-content">
            <div className="mission-text">
              <h2>Nuestra Misión</h2>
              <p>
                Proporcionar a nuestras familias productos frescos, de calidad y 
                accesibles, mientras apoyamos a productores locales y contribuimos 
                al desarrollo sostenible de nuestra comunidad.
              </p>
              
              <h3>Nuestra Visión</h3>
              <p>
                Ser el mercado de referencia en la región, reconocido por la 
                calidad de nuestros productos, el excelente servicio al cliente 
                y nuestro compromiso con la comunidad local.
              </p>
            </div>
            <div className="mission-image">
              <img 
                src="https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=500&h=400&fit=crop" 
                alt="Nuestra misión" 
              />
            </div>
          </div>
        </div>
      </div>

      {/* Contact CTA */}
      <div className="contact-cta">
        <div className="container">
          <h2>¿Tienes alguna pregunta?</h2>
          <p>Estamos aquí para ayudarte. No dudes en contactarnos.</p>
          <button className="cta-button">Contáctanos</button>
        </div>
      </div>
    </div>
  )
}

export default Nosotros
