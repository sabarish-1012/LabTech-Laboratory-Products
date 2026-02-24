import { Link } from "react-router-dom";

function Header() {
  return (
    <header className="header">
      <div className="container nav-wrap">
        <Link to="/" className="brand">LabTech Laboratory Products</Link>
        <nav className="nav-links">
          <a href="#products">Products</a>
          <a href="#about">About</a>
          <a href="#careers">Careers</a>
          <a href="#contact">Contact</a>
        </nav>
        <a href="#contact" className="nav-cta">Get Quote</a>
      </div>
      <nav className="mobile-quick-nav" aria-label="Mobile section links">
        <a href="#products">Products</a>
        <a href="#about">About</a>
        <a href="#careers">Careers</a>
        <a href="#contact">Contact</a>
      </nav>
    </header>
  );
}

export default Header;
