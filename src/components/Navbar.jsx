import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X, ShoppingBag, LogIn, LogOut, User } from 'lucide-react';
import { useCart } from '../context/CartContext';
import '../styles/Navbar.css';

/**
 * Navbar component provides site navigation, a cart item count badge,
 * mobile drawer toggle, and simulated user login/logout controls.
 */
export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { cartCount, user, login, logout } = useCart();

  // Helper to toggle mobile menu
  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  // Simulated Login/Logout flow
  const handleAuthClick = () => {
    if (user) {
      if (window.confirm("Are you sure you want to log out?")) {
        logout();
      }
    } else {
      const email = window.prompt("Enter your email address to log in:", "guest@aura.com");
      if (email) {
        if (email.includes('@') && email.length > 5) {
          login(email);
        } else {
          alert("Please enter a valid email address.");
        }
      }
    }
    // Close mobile menu if open
    setIsMenuOpen(false);
  };

  return (
    <>
      <nav className="navbar">
        <div className="container">
          {/* Logo on Left */}
          <Link to="/" className="nav-logo">
            AURA<span>.</span>
          </Link>

          {/* Desktop Links in Middle */}
          <ul className="nav-links">
            <li>
              <NavLink to="/" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
                Home
              </NavLink>
            </li>
            <li>
              <NavLink to="/shop" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
                Shop
              </NavLink>
            </li>
            <li>
              <NavLink to="/about" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
                About
              </NavLink>
            </li>
            <li>
              <NavLink to="/contact" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
                Contact
              </NavLink>
            </li>
          </ul>

          {/* Right Controls */}
          <div className="nav-actions">
            {/* User Profile / Login on Right */}
            {user ? (
              <div className="user-profile" title={`Logged in as ${user.email}`}>
                <img src={user.avatar} alt={user.name} className="user-avatar" />
                <span className="user-name">{user.name}</span>
                <button onClick={handleAuthClick} className="nav-icon-btn" title="Logout">
                  <LogOut size={20} />
                </button>
              </div>
            ) : (
              <button onClick={handleAuthClick} className="nav-auth-btn">
                Log In
              </button>
            )}

            {/* Shopping Cart Icon & Badge */}
            <Link to="/cart" className="nav-icon-btn" title="View Cart">
              <ShoppingBag size={22} />
              {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
            </Link>

            {/* Mobile Hamburger Button */}
            <button className="mobile-menu-btn" onClick={toggleMenu} aria-label="Toggle navigation menu">
              <Menu size={24} />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Navigation Drawer Backdrop */}
      <div 
        className={`mobile-drawer-backdrop ${isMenuOpen ? 'open' : ''}`} 
        onClick={toggleMenu} 
      />

      {/* Mobile Navigation Drawer Panel */}
      <aside className={`mobile-drawer ${isMenuOpen ? 'open' : ''}`}>
        <button className="mobile-drawer-close" onClick={toggleMenu} aria-label="Close menu">
          <X size={24} />
        </button>

        <ul className="mobile-nav-links">
          <li>
            <NavLink to="/" onClick={toggleMenu} className={({ isActive }) => isActive ? "mobile-nav-link active" : "mobile-nav-link"}>
              Home
            </NavLink>
          </li>
          <li>
            <NavLink to="/shop" onClick={toggleMenu} className={({ isActive }) => isActive ? "mobile-nav-link active" : "mobile-nav-link"}>
              Shop
            </NavLink>
          </li>
          <li>
            <NavLink to="/about" onClick={toggleMenu} className={({ isActive }) => isActive ? "mobile-nav-link active" : "mobile-nav-link"}>
              About
            </NavLink>
          </li>
          <li>
            <NavLink to="/contact" onClick={toggleMenu} className={({ isActive }) => isActive ? "mobile-nav-link active" : "mobile-nav-link"}>
              Contact
            </NavLink>
          </li>
          <li>
            <NavLink to="/cart" onClick={toggleMenu} className={({ isActive }) => isActive ? "mobile-nav-link active" : "mobile-nav-link"}>
              Cart ({cartCount})
            </NavLink>
          </li>
        </ul>

        {/* Mobile Authentication Button */}
        <div className="mobile-drawer-actions">
          {user ? (
            <div className="user-profile" style={{ display: 'flex', justifyContent: 'center', marginBottom: '16px' }}>
              <img src={user.avatar} alt={user.name} className="user-avatar" />
              <span className="user-name" style={{ maxWidth: 'none' }}>{user.name}</span>
            </div>
          ) : null}
          <button 
            onClick={handleAuthClick} 
            className="btn btn-primary" 
            style={{ width: '100%' }}
          >
            {user ? 'Log Out' : 'Log In'}
          </button>
        </div>
      </aside>
    </>
  );
}
