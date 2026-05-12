const shots = [
  {
    alt: "Moto custom vista lateral",
    src: "https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=800&q=80",
  },
  {
    alt: "Detalle de motor en taller",
    src: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=800&q=80",
  },
  {
    alt: "Moto con detalles en color",
    src: "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=800&q=80",
  },
  {
    alt: "Moto custom tres cuartos trasero",
    src: "https://images.unsplash.com/photo-1609630875171-b132b1d2ccf5?w=800&q=80",
  },
];

export default function Gallery() {
  return (
    <section className="section-block gallery" aria-labelledby="galeria-heading">
      <h2 id="galeria-heading" className="section-title">
        Galería de trabajos
      </h2>
      <div className="gallery__grid">
        {shots.map(({ alt, src }) => (
          <figure key={src} className="gallery__cell">
            <img src={src} alt={alt} loading="lazy" width={800} height={600} />
          </figure>
        ))}
      </div>
      <div className="gallery__actions">
        <button type="button" className="btn">
          Ver más
        </button>
      </div>
    </section>
  );
}
