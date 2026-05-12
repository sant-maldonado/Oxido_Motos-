const testimonials = [
  {
    author: "Mariana P.",
    quote:
      "Me resolvieron una falla electrica en el dia. Atencion clara y muy profesional.",
  },
  {
    author: "Lucas R.",
    quote:
      "Excelente servicio. Me explicaron todo antes de reparar y cumplieron los tiempos.",
  },
  {
    author: "Carlos M.",
    quote:
      "Hace anos llevo mi auto y siempre responden con honestidad y buen precio.",
  },
];

export default function Testimonials() {
  return (
    <section
      id="testimonios"
      className="section-block testimonials"
      aria-labelledby="testimonios-heading"
    >
      <h2 id="testimonios-heading" className="section-title">
        Lo que dicen nuestros clientes
      </h2>
      <div className="testimonials__grid">
        {testimonials.map((item) => (
          <blockquote className="testimonials__card" key={item.author}>
            <p className="testimonials__quote">&ldquo;{item.quote}&rdquo;</p>
            <cite className="testimonials__author">{item.author}</cite>
          </blockquote>
        ))}
      </div>
    </section>
  );
}
