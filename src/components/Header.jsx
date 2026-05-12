export default function Header() {
  return (
    <header className="hero">
      <div className="hero__overlay" aria-hidden="true" />
      <div className="hero__content">
        <div className="hero__brand">
          <span className="hero__line" aria-hidden="true" />
          <div className="hero__titles">
            <span className="hero__title">OXÍDO</span>
            <span className="hero__subtitle">MOTOS</span>
          </div>
          <span className="hero__line" aria-hidden="true" />
        </div>
        <p className="hero__tagline">
          Transformamos tu moto en una obra de arte.
        </p>
        <a className="btn hero__cta" href="#contacto">
          Solicitar turno
        </a>
      </div>
    </header>
  );
}
