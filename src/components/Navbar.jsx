import { NavLink } from 'react-router-dom'

function Navbar() {
  const getNavLinkClass = ({ isActive }) =>
    isActive ? 'nav-link active' : 'nav-link'

  return (
    <nav className="navbar">
      <NavLink to="/" className="navbar-brand">
        Toko Online
      </NavLink>

      <div className="navbar-menu">
        <NavLink to="/" end className={getNavLinkClass}>
          Beranda
        </NavLink>

        <NavLink to="/products" className={getNavLinkClass}>
          Semua Produk
        </NavLink>

        <NavLink to="/favorites" className={getNavLinkClass}>
          Favorit
        </NavLink>
      </div>
    </nav>
  )
}

export default Navbar