import { useState } from 'react';
import './App.css';

function App() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      title: "Fase de Inicio",
      content: (
        <>
          <div className="docs-section">
            <h4>📄 Documentos:</h4>
            <ul>
              <li><a href='https://docs.google.com/document/d/1JJattFi_JXvMOjmhyQMgNNlXe3SGNqXWvsnhg3K2ihY/edit?usp=drive_link' target='_blank'>Terminos de referencia</a></li>
              <li><a href='https://docs.google.com/document/d/1YerY97QJ-v1kapPlZh_Mkzo0myTANfwPrnXhQ6LuSxY/edit?usp=drive_link' target='_blank'>Carta de inicio de proyecto</a></li>
            </ul>
          </div>
        </>
      )
    },
    {
      title: "Fase de Planificación",
      content: (
        <>
          <h3>Plan del Proyecto</h3>
          <div className="docs-section">
            <h4>📄 Documentos:</h4>
            <ul>
              <li><a href='https://docs.google.com/document/d/18G2IUEAZocII-DR7TjhKB4EYSjezC6jtIBrMigKbbi0/edit?usp=drive_link' target='_blank'>Planificación del proyecto</a></li>
            </ul>
          </div>
        </>
      )
    },
    {
      title: "Fase de Diseño y Desarrollo",
      content: (
        <>
          <h3>Metodologías y Herramientas</h3>
          <div className="docs-section">
            <h4>📄 Documentos:</h4>
            <ul>
              <li> <a href='https://docs.google.com/document/d/1uqxYT5WADESq7C9F4dl3zC2w4jUv87xQ8w69DHoGi5s/edit?usp=drive_link' target='_blank' rel='noreferrer'>Diseño y  desarrollo</a></li>
              <li> <a href='https://www.figma.com/design/Vyb5fO78g5Srszm3YiVIIw/Untitled?node-id=0-1&t=roek2SkeBQus7Mwg-1' target='_blank' rel='noreferrer'>Diseño UI/UX</a></li>
              <li> <a href='https://aldeas-infantiles.vercel.app/' target='_blank' rel='noreferrer'>Prototipos</a></li>
            </ul>
          </div>
        </>
      )
    },
    {
      title: "Fase de Control de Calidad",
      content: (
        <>
          <h3>Pruebas y Despliegue</h3>
          <div className="docs-section">
            <h4>📄 Documentos:</h4>
            <ul>
              <li> <a href='https://docs.google.com/document/d/18Fm8eLom_0g8DTEZH0K2ZAgyBp0Ao4bimGNwI4JNHSU/edit?usp=drive_link' target='_blank' rel='noreferrer'>Planificación de pruebas y despliegue</a></li>
            </ul>
          </div>
        </>
      )
    },
    {
      title: "Fase de Cierre",
      content: (
        <>
          <h3>Documentación Final</h3>
          <div className="docs-section">
            <h4>📄 Documentos:</h4>
            <ul>
              <li> <a href='https://docs.google.com/document/d/1adoeFvmZMNSuBezalr-zoj2b8_Zle-yf/edit?usp=drive_link&ouid=113271917569950631809&rtpof=true&sd=true' target='_blank'>Manual usuario</a></li>
              <li> <a href='https://docs.google.com/document/d/1ZMIlDSl6kEdY7VOXDwl2dr6GPp4g5if5/edit?usp=drive_link&ouid=113271917569950631809&rtpof=true&sd=true' target='_blank'>Manual tecnico</a></li>
              <li> <a href='https://docs.google.com/document/d/1-bPU_DRztN-czHRfQDZcDp9qIhYgzmq9443rRnTaaPg/edit?usp=drive_link' target='_blank' rel='noreferrer'>Carta de entrega</a></li>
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
    </div>
  );
}

export default App;