import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Star, ShoppingBag, Check } from 'lucide-react';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import '../styles/ProductDetails.css';

/**
 * ProductDetails component shows single product profiles.
 * Features useParams, sizing tabs, quantity controllers, and dynamic cart triggers.
 */
export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState('M'); // Mock size selection
  const [isAdded, setIsAdded] = useState(false);

  // Load product based on routing param
  useEffect(() => {
    const foundProduct = products.find((p) => p.id === parseInt(id));
    if (foundProduct) {
      setProduct(foundProduct);
      // Reset state for new products
      setQuantity(1);
      setSelectedSize('M');
      setIsAdded(false);
    } else {
      setProduct(null);
    }
  }, [id]);

  // Handle addition to cart state
  const handleAddToCart = () => {
    if (!product) return;
    
    // Pass product and the selected quantity to context
    addToCart(product, quantity);
    
    // Show visual confirmation on button
    setIsAdded(true);
    setTimeout(() => {
      setIsAdded(false);
    }, 2000);
  };

  // Guard clause for invalid product IDs
  if (product === undefined || product === null) {
    return (
      <div className="container" style={{ padding: '80px 24px', textAlign: 'center' }}>
        <h2 style={{ marginBottom: '16px', fontWeight: 300 }}>Garment Not Found</h2>
        <p style={{ color: 'var(--color-secondary)', marginBottom: '30px' }}>
          The item you are searching for does not exist or has been removed from our current collection.
        </p>
        <Link to="/shop" className="btn btn-primary">
          Back to Catalog
        </Link>
      </div>
    );
  }

  // Helper to render rating stars
  const renderStars = (ratingValue) => {
    const stars = [];
    const fullStars = Math.floor(ratingValue);
    for (let i = 0; i < 5; i++) {
      if (i < fullStars) {
        stars.push(<Star key={i} size={14} fill="currentColor" />);
      } else {
        stars.push(<Star key={i} size={14} />);
      }
    }
    return stars;
  };

  return (
    <div className="product-details-page fade-in">
      <div className="container product-details-container">
        {/* Back Link */}
        <div className="back-btn-wrapper">
          <Link to="/shop" className="btn-back">
            <ArrowLeft size={16} />
            Back to Shop
          </Link>
        </div>

        {/* Details Grid */}
        <div className="details-grid">
          {/* Left Panel: Image Showcase */}
          <div className="details-gallery">
            <div className="details-image-wrapper">
              <img 
                src={product.image} 
                alt={product.name} 
                className="details-main-img" 
              />
            </div>
          </div>

          {/* Right Panel: Product Specifications Info */}
          <div className="details-info">
            <span className="details-category">{product.category}</span>
            <h1 className="details-name">{product.name}</h1>
            
            <div className="details-rating-row">
              <div className="rating-stars">{renderStars(product.rating)}</div>
              <span className="details-reviews-count">
                {product.rating} / 5 ({product.reviews} customer reviews)
              </span>
            </div>

            <div className="details-price">
              ${product.price.toFixed(2)}
            </div>

            <p className="details-description">
              {product.description}
            </p>

            {/* Sizing Selectors (Mock design for clothing) */}
            <div className="details-options">
              <h4 className="options-title">Select Size</h4>
              <div className="size-selector">
                {['XS', 'S', 'M', 'L', 'XL'].map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`size-btn ${selectedSize === size ? 'active' : ''}`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Purchase Options */}
            <div className="purchase-section">
              {/* Quantity Counter */}
              <div className="quantity-selector">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="qty-btn"
                  aria-label="Decrease quantity"
                >
                  -
                </button>
                <span className="qty-value">{quantity}</span>
                <button 
                  onClick={() => setQuantity(quantity + 1)}
                  className="qty-btn"
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>

              {/* Add to Cart button */}
              <button 
                onClick={handleAddToCart} 
                className={`btn btn-add-to-cart-large ${isAdded ? 'btn-secondary' : 'btn-primary'}`}
                disabled={isAdded}
              >
                {isAdded ? (
                  <>
                    <Check size={16} style={{ marginRight: '8px' }} />
                    Added to Bag
                  </>
                ) : (
                  <>
                    <ShoppingBag size={16} style={{ marginRight: '8px' }} />
                    Add to Bag
                  </>
                )}
              </button>
            </div>

            {/* Product bullet lists */}
            {product.details && product.details.length > 0 && (
              <div className="specs-section">
                <h4>Composition & Care</h4>
                <ul className="specs-list">
                  {product.details.map((detail, idx) => (
                    <li key={idx} className="specs-item">
                      <span className="specs-dot" />
                      {detail}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
