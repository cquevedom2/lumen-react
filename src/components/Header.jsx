function Header() {
  return (
    <header className="site-header">
      <div className="container header-content">
        <a href="#inicio" className="logo">Lumen<span className="logo-dot">.</span></a>
        <nav className="main-nav">
          <ul>
            <li><a href="#inicio">Inicio</a></li>
            <li><a href="#caracteristicas">Características</a></li>
            <li><a href="#registro">Registro</a></li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Header;
