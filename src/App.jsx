import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.jpg'
import CardItem from './components/CardItem'
import './assets/css/components/App.css'

const cards = [
  {
    id: 1,
    title: 'React',
    description: 'Biblioteca de JavaScript para construir interfaces de usuario declarativas y basadas en componentes.',
    imageSrc: reactLogo,
    imageAlt: 'Logo de React',
  },
  {
    id: 2,
    title: 'Vite',
    description: 'Herramienta de construcción moderna que ofrece un entorno de desarrollo ultra rápido para proyectos web.',
    imageSrc: viteLogo,
    imageAlt: 'Logo de Vite',
  },
  {
    id: 3,
    title: 'Buenas Prácticas',
    description: 'Proyecto de ejemplo para aprender el uso correcto de props, state, useState y eventos en React.',
    imageSrc: heroImg,
    imageAlt: 'Imagen de buenas prácticas',
  },
]

function App() {
  return (
    <>
      <section className="app-hero">
        <h1>Buenas Prácticas<br />en React</h1>
        <p className="app-hero-sub">
          Un componente reutilizable que demuestra el uso de props, estado y eventos.
        </p>
        <div className="app-tags">
          <span className="app-tag">Props</span>
          <span className="app-tag">useState</span>
          <span className="app-tag">onClick</span>
          <span className="app-tag">onChange</span>
        </div>
      </section>

      <section className="cards-section">
        <p className="cards-section-label">Componentes</p>
        <div className="cards-grid">
          {cards.map((card) => (
            <CardItem
              key={card.id}
              title={card.title}
              description={card.description}
              imageSrc={card.imageSrc}
              imageAlt={card.imageAlt}
            />
          ))}
        </div>
      </section>
    </>
  )
}

export default App
