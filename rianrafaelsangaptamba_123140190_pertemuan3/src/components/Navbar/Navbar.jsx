
import { NavLink } from 'react-router-dom';

function Navbar() {
  return (
    <nav className="navbar">
      <NavLink to="/" className="brand">
        MyBookShelf
      </NavLink>

      <div className="nav-links">
        <NavLink to="/" end>
          Beranda
        </NavLink>
        <NavLink to="/stats">
          Statistik
        </NavLink>
      </div>
    </nav>
  );
}

Navbar.propTypes = {};

export default Navbar;