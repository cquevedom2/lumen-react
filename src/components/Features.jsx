function Features() {
  const cards = [
    { title: 'Control por voz', desc: 'Habla de forma natural y Lumen ejecuta tus órdenes al instante.' },
    { title: 'Integración con tu hogar', desc: 'Conecta luces, cámaras y dispositivos inteligentes desde un solo lugar.' },
    { title: 'Conversaciones con IA', desc: 'Mantén charlas naturales y obtén respuestas inteligentes en tiempo real.' },
  ];

  return (
    <section id="caracteristicas" className="features">
      <div className="container">
        <h2 className="section-title">¿Qué puede hacer Lumen?</h2>
        <div className="features-grid">
          {cards.map((card, i) => (
            <article className="feature-card" key={i}>
              <h3>{card.title}</h3>
              <p>{card.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Features;
