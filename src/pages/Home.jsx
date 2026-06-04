import { Link } from 'react-router-dom';
import { Truck, RotateCcw, ShieldCheck, Heart } from 'lucide-react';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';
import '../styles/Home.css';

/**
 * Home page component representing the landing page.
 * It contains a hero section, category promotions, featured products, and store benefits.
 */
export default function Home() {
  // Select first 4 products as featured items
  const featuredProducts = products.slice(0, 4);

  return (
    <div className="home-page fade-in">
      {/* 1. Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <p className="hero-subtitle">New Collection</p>
          <h1 className="hero-title">Timeless <span>Minimalism</span></h1>
          <p className="hero-text">
            Experience the perfect blend of premium craftsmanship, sustainable fabrics, and modern silhouettes designed for everyday elegance.
          </p>
          <Link to="/shop" className="btn btn-primary">
            Shop Collection
          </Link>
        </div>
      </section>

      <div className="container">
        {/* 2. Category Quick Promo Cards */}
        <section className="category-promo-section">
          <div className="category-promo-grid">
            {/* Women */}
            <div className="category-promo-card">
              <img 
                src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=600&auto=format&fit=crop&q=80" 
                alt="Women's Collection" 
                className="category-promo-img" 
              />
              <div className="category-promo-overlay">
                <h3 className="category-promo-title">Women</h3>
                <Link to="/shop" className="category-promo-link">
                  Explore
                </Link>
              </div>
            </div>

            {/* Men */}
            <div className="category-promo-card">
              <img 
                src="https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=600&auto=format&fit=crop&q=80" 
                alt="Men's Collection" 
                className="category-promo-img" 
              />
              <div className="category-promo-overlay">
                <h3 className="category-promo-title">Men</h3>
                <Link to="/shop" className="category-promo-link">
                  Explore
                </Link>
              </div>
            </div>

            {/* Accessories */}
            <div className="category-promo-card">
              <img 
                src="https://images.unsplash.com/photo-1509319117193-57bab727e09d?w=600&auto=format&fit=crop&q=80" 
                alt="Accessories" 
                className="category-promo-img" 
              />
              <div className="category-promo-overlay">
                <h3 className="category-promo-title">Accessories</h3>
                <Link to="/shop" className="category-promo-link">
                  Explore
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Featured Products */}
        <section className="featured-section">
          <h2 className="section-title">Featured Items</h2>
          <div className="featured-grid">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="featured-actions">
            <Link to="/shop" className="btn btn-secondary">
              View All Products
            </Link>
          </div>
        </section>
      </div>

      {/* 4. Retail Store Benefits */}
      <section className="features-section">
        <div className="container">
          <div className="features-grid">
            <div className="feature-item">
              <div className="feature-icon-wrapper">
                <Truck size={32} strokeWidth={1.5} />
              </div>
              <h3 className="feature-title">Free Shipping</h3>
              <p className="feature-desc">Complimentary shipping on all orders over $150.</p>
            </div>
            
            <div className="feature-item">
              <div className="feature-icon-wrapper">
                <RotateCcw size={32} strokeWidth={1.5} />
              </div>
              <h3 className="feature-title">30-Day Returns</h3>
              <p className="feature-desc">Easy, hassle-free returns and exchanges within 30 days.</p>
            </div>

            <div className="feature-item">
              <div className="feature-icon-wrapper">
                <ShieldCheck size={32} strokeWidth={1.5} />
              </div>
              <h3 className="feature-title">Secure Checkout</h3>
              <p className="feature-desc">Encrypted payment options ensuring your transactions are safe.</p>
            </div>

            <div className="feature-item">
              <div className="feature-icon-wrapper">
                <Heart size={32} strokeWidth={1.5} />
              </div>
              <h3 className="feature-title">Conscious Materials</h3>
              <p className="feature-desc">100% traceably sourced natural wool, organic linen, and recycled fibers.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
