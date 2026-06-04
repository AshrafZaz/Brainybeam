import { useEffect } from 'react';
import { Routes, Route, useLocation, Link } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Shop from './pages/Shop';
import ProductDetails from './pages/ProductDetails';
import About from './pages/About';
import Contact from './pages/Contact';
import Cart from './pages/Cart';
import { CartProvider } from './context/CartContext';

// ScrollToTop utility that automatically scrolls the browser window to top on route change.
// Crucial for multi-page routing to ensure a premium user experience.
function ScrollToTop() {
  const { pathname } = useLocation();
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  
  return null;
}

/**
 * App component establishes the base grid layout, imports pages,
 * coordinates global routes, and manages the shop footer.
 */
function App() {
  return (
    <CartProvider>
      <div className="app-container">
        {/* Scroll helper */}
        <ScrollToTop />

        {/* Global Navigation Bar */}
        <Navbar />

        {/* Dynamic Route Pages Container */}
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/shop/:id" element={<ProductDetails />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/cart" element={<Cart />} />
            {/* Fallback route back to Home */}
            <Route path="*" element={<Home />} />
          </Routes>
        </main>

        {/* Premium Minimalist Brand Footer */}
        <footer 
          style={{
            backgroundColor: 'var(--color-bg-sec)',
            borderTop: '1px solid var(--color-border)',
            padding: '60px 0 30px',
            marginTop: '80px',
            color: 'var(--color-secondary)'
          }}
        >
          <div className="container">
            <div 
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: '40px',
                textAlign: 'left',
                marginBottom: '40px'
              }}
            >
              {/* Brand Statement */}
              <div>
                <h3 
                  style={{
                    color: 'var(--color-primary)',
                    letterSpacing: '2px',
                    textTransform: 'uppercase',
                    fontSize: '1.2rem',
                    marginBottom: '16px'
                  }}
                >
                  AURA.
                </h3>
                <p style={{ fontSize: '0.8rem', lineHeight: '1.6' }}>
                  A modern clothing brand dedicated to offering premium quality wardrobe basics and essentials made from ethically sourced, sustainable textiles.
                </p>
              </div>

              {/* Navigation Links */}
              <div>
                <h4 style={{ color: 'var(--color-primary)', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '16px' }}>
                  Shop
                </h4>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.8rem' }}>
                  <li><Link to="/shop" style={{ hover: 'color: var(--color-primary)' }}>New Arrivals</Link></li>
                  <li><Link to="/shop">Women's Collection</Link></li>
                  <li><Link to="/shop">Men's Collection</Link></li>
                  <li><Link to="/shop">Accessories</Link></li>
                </ul>
              </div>

              {/* Corporate Links */}
              <div>
                <h4 style={{ color: 'var(--color-primary)', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '16px' }}>
                  Information
                </h4>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.8rem' }}>
                  <li><Link to="/about">Our Story</Link></li>
                  <li><Link to="/about">Sustainability</Link></li>
                  <li><Link to="/contact">Contact Support</Link></li>
                  <li><a href="#returns">Shipping & Returns</a></li>
                </ul>
              </div>

              {/* Newsletter Sub */}
              <div>
                <h4 style={{ color: 'var(--color-primary)', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '16px' }}>
                  Newsletter
                </h4>
                <p style={{ fontSize: '0.8rem', marginBottom: '12px' }}>
                  Subscribe to receive updates on collections, private sales, and events.
                </p>
                <form 
                  onSubmit={(e) => { e.preventDefault(); alert('Subscribed successfully!'); e.target.reset(); }}
                  style={{ display: 'flex', gap: '8px' }}
                >
                  <input 
                    type="email" 
                    placeholder="your.email@address.com" 
                    required 
                    style={{
                      padding: '8px 12px',
                      fontSize: '0.75rem',
                      border: '1px solid var(--color-border)',
                      flexGrow: 1,
                      outline: 'none',
                      backgroundColor: 'var(--color-bg-main)'
                    }} 
                  />
                  <button 
                    type="submit" 
                    className="btn btn-primary" 
                    style={{ padding: '8px 16px', fontSize: '0.7rem' }}
                  >
                    Join
                  </button>
                </form>
              </div>
            </div>

            {/* Copyright & Stamp */}
            <div 
              style={{
                borderTop: '1px solid var(--color-border)',
                paddingTop: '24px',
                display: 'flex',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '16px',
                fontSize: '0.75rem'
              }}
            >
              <span>&copy; {new Date().getFullYear()} AURA Wear. All rights reserved.</span>
              <div style={{ display: 'flex', gap: '20px' }}>
                <a href="#privacy">Privacy Policy</a>
                <a href="#terms">Terms of Service</a>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </CartProvider>
  );
}

export default App;
