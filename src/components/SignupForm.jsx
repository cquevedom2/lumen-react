import { useState } from 'react';

function SignupForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [terms, setTerms] = useState(false);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (name.trim().length < 3) newErrors.name = 'El nombre debe tener al menos 3 caracteres.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) newErrors.email = 'Introduce un correo válido.';
    if (!terms) newErrors.terms = 'Debes aceptar los términos.';
    return newErrors;
  };

  const handleBlur = (field) => {
    setTouched({ ...touched, [field]: true });
    setErrors(validate());
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setTouched({ name: true, email: true, terms: true });
    const newErrors = validate();
    setErrors(newErrors);
    if (Object.keys(newErrors).length === 0) setSubmitted(true);
  };

  if (submitted) {
    return (
      <section id="registro" className="signup">
        <div className="container signup-container">
          <div className="success-message">
            <h3>¡Bienvenido a Lumen!</h3>
            <p>Te has registrado exitosamente.</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="registro" className="signup">
      <div className="container signup-container">
        <h2 className="section-title">Reserva tu Lumen</h2>
        <form className="signup-form" onSubmit={handleSubmit} noValidate>

          <div className="form-group">
            <label htmlFor="name">Nombre completo</label>
            <input
              type="text" id="name" placeholder="Ej. Juan Pérez"
              className={touched.name ? (errors.name ? 'input-error' : 'input-success') : ''}
              value={name}
              onChange={(e) => setName(e.target.value)}
              onBlur={() => handleBlur('name')}
            />
            {touched.name && (
              <small className={`error-msg ${errors.name ? 'error' : 'success'}`}>
                {errors.name || '✓ Correcto'}
              </small>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="email">Correo electrónico</label>
            <input
              type="email" id="email" placeholder="tucorreo@ejemplo.com"
              className={touched.email ? (errors.email ? 'input-error' : 'input-success') : ''}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onBlur={() => handleBlur('email')}
            />
            {touched.email && (
              <small className={`error-msg ${errors.email ? 'error' : 'success'}`}>
                {errors.email || '✓ Correo válido'}
              </small>
            )}
          </div>

          <div className="form-group">
            <label className="checkbox-label">
              <input type="checkbox" checked={terms} onChange={(e) => setTerms(e.target.checked)} />
              Acepto los términos y condiciones.
            </label>
            {touched.terms && errors.terms && (
              <small className="error-msg error">{errors.terms}</small>
            )}
          </div>

          <button type="submit" className="btn btn-primary btn-submit">Registrarme</button>
        </form>
      </div>
    </section>
  );
}

export default SignupForm;
