
import { useState } from "react";
import { NavLink } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Navbar() {
  const { cart } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);

  const totalItems = cart.reduce(
    (total, item) => total + item.quantity,
    0,
  );

  const getNavLinkClass = ({ isActive }) =>
    isActive ? "nav-link active" : "nav-link";

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="navbar">
      <div className="navbar-container">
        <NavLink to="/" className="navbar-brand" onClick={closeMenu}>
          <span className="brand-icon">T</span>
          <span>TokoOnline</span>
        </NavLink>

        <button
          type="button"
          className="navbar-toggle"
          aria-label="Buka navigasi"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <nav className={`navbar-menu ${menuOpen ? "menu-open" : ""}`}>
          <NavLink
            to="/"
            end
            className={getNavLinkClass}
            onClick={closeMenu}
          >
            Beranda
          </NavLink>

          <NavLink
            to="/products"
            className={getNavLinkClass}
            onClick={closeMenu}
          >
            Semua Produk
          </NavLink>

          <NavLink
            to="/favorites"
            className={getNavLinkClass}
            onClick={closeMenu}
          >
            Favorit
          </NavLink>
        </nav>

        <div className="navbar-actions">
          <NavLink
            to="/cart"
            className="navbar-cart"
            onClick={closeMenu}
            aria-label={`Keranjang, ${totalItems} barang`}
          >
            <span className="cart-icon">♧</span>
            <span className="cart-label">Keranjang</span>
            <span className="cart-badge">{totalItems}</span>
          </NavLink>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
