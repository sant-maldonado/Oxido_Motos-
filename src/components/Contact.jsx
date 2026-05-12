export default function Contact() {
  return (
    <section
      id="contacto"
      className="section-block contact"
      aria-labelledby="contacto-heading"
    >
      <h2 id="contacto-heading" className="section-title">
        Contáctanos
      </h2>
      <ul className="contact__row">
        <li className="contact__item">
          <span className="contact__icon" aria-hidden>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M12 21s-8-4.5-8-11a8 8 0 0116 0c0 6.5-8 11-8 11z" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="12" cy="10" r="3" />
            </svg>
          </span>
          <span>Rosario, Santa Fe</span>
        </li>
        <li className="contact__item">
          <span className="contact__icon" aria-hidden>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <a href="tel:+543415551234">+54 341 555 1234</a>
        </li>
        <li className="contact__item">
          <span className="contact__icon" aria-hidden>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M22 6l-10 7L2 6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <a href="mailto:hola@oxidomotos.com">hola@oxidomotos.com</a>
        </li>
      </ul>
    </section>
  );
}
