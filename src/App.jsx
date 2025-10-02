import { useState } from 'react';
import './App.css';

function App() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      title: "Fase de Inicio",
      content: (
        <>
          <div style={{marginBottom: '2rem'}}>
            <h3>🚀 Definición del Alcance del Proyecto</h3>
            <p style={{fontSize: '1.2rem', lineHeight: '1.6', marginBottom: '1.5rem', color: 'rgba(255,255,255,0.9)'}}>
              En esta fase inicial establecemos los fundamentos del proyecto para el desarrollo de la plataforma web 
              de Aldeas Infantiles SOS Bolivia, definiendo objetivos, alcance y recursos necesarios.
            </p>
          </div>
          <div className="docs-section">
            <h4>📄 Documentos de Referencia:</h4>
            <ul>
              <li><a href='https://docs.google.com/document/d/1JJattFi_JXvMOjmhyQMgNNlXe3SGNqXWvsnhg3K2ihY/edit?usp=drive_link' target='_blank'>Términos de Referencia</a></li>
              <li><a href='https://docs.google.com/document/d/1YerY97QJ-v1kapPlZh_Mkzo0myTANfwPrnXhQ6LuSxY/edit?usp=drive_link' target='_blank'>Carta de Inicio de Proyecto</a></li>
            </ul>
          </div>
        </>
      )
    },
    {
      title: "Fase de Planificación",
      content: (
        <>
          <div style={{marginBottom: '2rem'}}>
            <h3>📋 Estrategia y Planificación Detallada</h3>
            <p style={{fontSize: '1.2rem', lineHeight: '1.6', marginBottom: '1.5rem', color: 'rgba(255,255,255,0.9)'}}>
              Desarrollamos un plan integral que considera las necesidades específicas de la organización, 
              priorizando la experiencia del usuario y la accesibilidad para maximizar el impacto social.
            </p>
          </div>
          <div className="docs-section">
            <h4>📄 Documentos de Planificación:</h4>
            <ul>
              <li><a href='https://docs.google.com/document/d/18G2IUEAZocII-DR7TjhKB4EYSjezC6jtIBrMigKbbi0/edit?usp=drive_link' target='_blank'>Plan Detallado del Proyecto</a></li>
            </ul>
          </div>
        </>
      )
    },
    {
      title: "Fase de Diseño y Desarrollo",
      content: (
        <>
          <div style={{marginBottom: '2rem'}}>
            <h3>🎨 Creación y Desarrollo de la Solución</h3>
            <p style={{fontSize: '1.2rem', lineHeight: '1.6', marginBottom: '1.5rem', color: 'rgba(255,255,255,0.9)'}}>
              Implementamos metodologías ágiles para crear una plataforma que refleje la misión de Aldeas Infantiles, 
              enfocándonos en crear conexiones emocionales que inspiren la participación y las donaciones.
            </p>
          </div>
          <div className="docs-section">
            <h4>�️ Recursos de Desarrollo:</h4>
            <ul>
              <li> <a href='https://docs.google.com/document/d/1uqxYT5WADESq7C9F4dl3zC2w4jUv87xQ8w69DHoGi5s/edit?usp=drive_link' target='_blank' rel='noreferrer'>Documentación de Diseño y Desarrollo</a></li>
              <li> <a href='https://www.figma.com/design/Vyb5fO78g5Srszm3YiVIIw/Untitled?node-id=0-1&t=roek2SkeBQus7Mwg-1' target='_blank' rel='noreferrer'>Diseño UI/UX en Figma</a></li>
              <li> <a href='https://aldeas-infantiles.vercel.app/' target='_blank' rel='noreferrer'>Prototipo Funcional</a></li>
            </ul>
          </div>
        </>
      )
    },
    {
      title: "Fase de Control de Calidad",
      content: (
        <>
          <div style={{marginBottom: '2rem'}}>
            <h3>✅ Pruebas y Aseguramiento de Calidad</h3>
            <p style={{fontSize: '1.2rem', lineHeight: '1.6', marginBottom: '1.5rem', color: 'rgba(255,255,255,0.9)'}}>
              Realizamos pruebas exhaustivas para garantizar que la plataforma funcione correctamente en todos los 
              dispositivos y navegadores, asegurando una experiencia óptima para todos los usuarios.
            </p>
          </div>
          <div className="docs-section">
            <h4>� Documentación de Pruebas:</h4>
            <ul>
              <li> <a href='https://docs.google.com/document/d/18Fm8eLom_0g8DTEZH0K2ZAgyBp0Ao4bimGNwI4JNHSU/edit?usp=drive_link' target='_blank' rel='noreferrer'>Plan de Pruebas y Despliegue</a></li>
            </ul>
          </div>
        </>
      )
    },
    {
      title: "Fase de Cierre",
      content: (
        <>
          <div style={{marginBottom: '2rem'}}>
            <h3>🎯 Entrega y Documentación Final</h3>
            <p style={{fontSize: '1.2rem', lineHeight: '1.6', marginBottom: '1.5rem', color: 'rgba(255,255,255,0.9)'}}>
              Completamos el proyecto con la entrega de todos los materiales, manuales de usuario y técnicos, 
              asegurando una transición exitosa y el mantenimiento continuo de la plataforma.
            </p>
          </div>
          <div className="docs-section">
            <h4>� Documentación de Entrega:</h4>
            <ul>
              <li> <a href='https://docs.google.com/document/d/1adoeFvmZMNSuBezalr-zoj2b8_Zle-yf/edit?usp=drive_link&ouid=113271917569950631809&rtpof=true&sd=true' target='_blank'>Manual de Usuario</a></li>
              <li> <a href='https://docs.google.com/document/d/1ZMIlDSl6kEdY7VOXDwl2dr6GPp4g5if5/edit?usp=drive_link&ouid=113271917569950631809&rtpof=true&sd=true' target='_blank'>Manual Técnico</a></li>
              <li> <a href='https://docs.google.com/document/d/1-bPU_DRztN-czHRfQDZcDp9qIhYgzmq9443rRnTaaPg/edit?usp=drive_link' target='_blank' rel='noreferrer'>Carta de Entrega Final</a></li>
            </ul>
          </div>
        </>
      )
    },
  ];

  const nextSlide = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    }
  };

  const prevSlide = () => {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowRight') nextSlide();
    if (e.key === 'ArrowLeft') prevSlide();
  };

  return (
    <div className="app" onKeyDown={handleKeyDown} tabIndex={0}>
      {/* Header */}
      {/* <header className="header">
        <div className="header-container">
          <div className="logo-section">
            <div className="logo-circle">
              <span className="logo-text">AI</span>
            </div>
            <span className="organization-name">Aldeas Infantiles SOS Bolivia</span>
          </div>
          <nav className="nav-menu">
            <a href="#inicio" className="nav-link">Inicio</a>
            <a href="#quienes-somos" className="nav-link">Quiénes somos</a>
            <a href="#programas" className="nav-link">Programas</a>
            <button className="donate-btn">Donaciones</button>
            <a href="#contacto" className="nav-link">Contacto</a>
          </nav>
        </div>
      </header> */}

      {/* Main Content */}
      <main className="main-content">
        <div className="slide">
          <div className="slide-header">
            <h1>{slides[currentSlide].title}</h1>
            {slides[currentSlide].weight && <span className="weight">{slides[currentSlide].weight}</span>}
          </div>
          <div className="content">
            {slides[currentSlide].content}
          </div>
          <div className="slide-navigation">
            {currentSlide > 0 && (
              <button onClick={prevSlide} className="nav-btn prev-btn">
                ← Anterior
              </button>
            )}
            <span className="slide-counter">
              {currentSlide + 1} / {slides.length}
            </span>
            {currentSlide < slides.length - 1 && (
              <button onClick={nextSlide} className="nav-btn next-btn">
                Siguiente →
              </button>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;