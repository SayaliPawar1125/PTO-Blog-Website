
import { useState } from "react";
import { Menu, X, Search, ArrowUpRight } from "lucide-react";
import "./Header.css";

function Header({ searchTerm = "", setSearchTerm = () => {} }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="pto-header">
      <div className="header-container">

        <a href="#home" className="brand-logo" onClick={closeMenu}>
          <img src="/logo.png" alt="PTO Logo" />
        </a>

        <nav className={`nav-links ${menuOpen ? "active" : ""}`}>
          <a href="#home" onClick={closeMenu}>Home</a>
          <a href="#articles" onClick={closeMenu}>Insights</a>
          <a href="#about" onClick={closeMenu}>About PTO</a>
          <a href="#newsletter" onClick={closeMenu}>Contact</a>
        </nav>

        <div className="header-actions">
          <div className="header-search">
            <Search size={17} />
            <input
              type="search"
              placeholder="Search insights"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              aria-label="Search articles"
            />
          </div>

          <a href="#newsletter" className="header-cta">
            Subscribe <ArrowUpRight size={16} />
          </a>
        </div>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

      </div>
    </header>
  );
}

export default Header;
