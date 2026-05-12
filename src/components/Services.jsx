const items = [
  {
    label: "Pintura personalizada",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
        <path d="M4 16l4-4 4 4 8-8" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M14 6h4v4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    label: "Escapes y potenciación",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
        <path d="M6 18V8l4-2v12" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M10 6l8-2v14l-8-2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    label: "Tapizado y estética",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
        <path d="M4 14c2-4 6-6 8-8s4 4 2 8-6 6-8 8-4-4-2-8z" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M12 10v4" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    label: "Mantenimiento general",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
        <path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
];

export default function Services() {
  return (
    <section className="section-block services" aria-labelledby="servicios-heading">
      <h2 id="servicios-heading" className="section-title">
        Nuestros servicios
      </h2>
      <ul className="services__grid">
        {items.map(({ label, icon }) => (
          <li key={label} className="services__item">
            <div className="services__icon">{icon}</div>
            <span className="services__label">{label}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
