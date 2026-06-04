import { Globe, Shield, Heart } from 'lucide-react';
import '../styles/About.css';

/**
 * About page describes the business values, origins, and sustainability mission.
 */
export default function About() {
  return (
    <div className="about-page fade-in">
      <div className="container about-container">
        {/* Header */}
        <header className="about-header">
          <h1>Our Story</h1>
          <p className="about-subtitle">
            Crafting premium, minimalist essentials designed to be worn for years, not seasons.
          </p>
        </header>

        {/* Brand Origin Story */}
        <section className="about-story-row">
          <div className="story-content">
            <h2>Modern Wardrobe Essentials</h2>
            <p className="story-text">
              Founded in 2021, AURA emerged from a desire to break away from the cycles of fast fashion. We believed that clothes should be designed thoughtfully, manufactured ethically, and built to last.
            </p>
            <p className="story-text">
              Our designs look to achieve absolute simplicity by stripping away unnecessary elements. We focus on premium organic fabrics, precise tailoring, and neutral color tones that integrate seamlessly into any existing wardrobe.
            </p>
            <p className="story-text">
              By working directly with small family-owned mills and manufacturing facilities in Portugal and Italy, we bypass traditional retail markup layers to offer high-end luxury products at sensible prices.
            </p>
          </div>
          <div className="story-image-wrapper">
            <img 
              src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=800&auto=format&fit=crop&q=80" 
              alt="Design Atelier" 
              className="story-img"
            />
          </div>
        </section>

        {/* Brand Values Panels */}
        <section className="values-section">
          <div className="container">
            <h2 className="values-title">Our Values</h2>
            <div className="values-grid">
              {/* Value 1 */}
              <div className="value-card">
                <div className="value-icon-wrapper">
                  <Globe size={32} strokeWidth={1.5} />
                </div>
                <h3 className="value-name">Eco-Responsibility</h3>
                <p className="value-desc">
                  We commit to using certified organic cotton, raw linen, recycled cashmere, and low-impact dyes that conserve water and protect ecosystems.
                </p>
              </div>

              {/* Value 2 */}
              <div className="value-card">
                <div className="value-icon-wrapper">
                  <Heart size={32} strokeWidth={1.5} />
                </div>
                <h3 className="value-name">Ethical Manufacturing</h3>
                <p className="value-desc">
                  Every partner factory in our supply chain guarantees fair living wages, regulated working hours, and safe, dignified workspaces for all craftspeople.
                </p>
              </div>

              {/* Value 3 */}
              <div className="value-card">
                <div className="value-icon-wrapper">
                  <Shield size={32} strokeWidth={1.5} />
                </div>
                <h3 className="value-name">Built to Last</h3>
                <p className="value-desc">
                  We don't settle for cheap shortcuts. From double-needle stitching to reinforced seam finishes, our garments are crafted to withstand years of wear and laundering.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Quote banner */}
        <section className="about-quote-section">
          <p className="quote-text">
            "We do not design garments for a single occasion. We construct envelopes of comfort and confidence that fit effortlessly into the rhythm of your daily life."
          </p>
          <span className="quote-author">— Sophia Rossi, Head of Design</span>
        </section>
      </div>
    </div>
  );
}
