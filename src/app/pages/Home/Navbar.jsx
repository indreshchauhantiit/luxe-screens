import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">

      <div className="logo">
        LUXE <span>SCREENS</span>
      </div>

      <div className="nav-links">

        <Link to="/">Home</Link>

        <a href="/#theatres">Theatres</a>

        <Link to="/gallery">Gallery</Link>

        <a href="/#planner">AI Planner</a>

        <a href="/#book">Book Now</a>

        <a href="/#contact">Contact</a>

      </div>

      <button className="mobile-menu">
        ☰
      </button>

    </nav>
  );
}

export default Navbar;