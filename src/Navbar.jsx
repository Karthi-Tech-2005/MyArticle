import { NavLink, Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          <h2>
            MyArticle<span>.</span>
          </h2>
        </Link>

        <nav className="nav-links">
          <NavLink to="/" end className="nav-item">
            Home
          </NavLink>
          <NavLink to="/about" className="nav-item">
            About
          </NavLink>
          <NavLink to="/articles" className="nav-item">
            Articles
          </NavLink>
          <NavLink to="/contact" className="nav-item">
            Contact
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
