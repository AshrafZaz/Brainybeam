import { useState } from 'react';
import { Mail, Phone, MapPin, Clock } from 'lucide-react';
import '../styles/Contact.css';

/**
 * Contact page houses the contact form, validations, and office directions.
 */
export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  
  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Validate form fields
  const validateForm = () => {
    const tempErrors = {};
    
    // Name validation
    if (!formData.name.trim()) {
      tempErrors.name = 'Name is required';
    } else if (formData.name.trim().length < 2) {
      tempErrors.name = 'Name must be at least 2 characters long';
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      tempErrors.email = 'Email address is required';
    } else if (!emailRegex.test(formData.email)) {
      tempErrors.email = 'Please enter a valid email address';
    }

    // Message validation
    if (!formData.message.trim()) {
      tempErrors.message = 'Message content is required';
    } else if (formData.message.trim().length < 10) {
      tempErrors.message = 'Message must contain at least 10 characters';
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  // Input change handler
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
    
    // Clear validation error when editing field
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  // Form submission handler
  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      // Simulate API submission
      console.log('Sending contact form data:', formData);
      setIsSubmitted(true);
      
      // Reset form fields
      setFormData({ name: '', email: '', message: '' });
      setErrors({});
    }
  };

  return (
    <div className="contact-page fade-in">
      <div className="container contact-container">
        {/* Header */}
        <header className="contact-header">
          <h1>Get In Touch</h1>
          <p className="contact-subtitle">
            Have questions about sizes, fabrics, or shipping? Drop us a line. We are here to help.
          </p>
        </header>

        {/* Contact Layout Grid */}
        <div className="contact-grid">
          {/* Left Panel: Contact Form */}
          <div className="contact-form-side">
            {isSubmitted ? (
              /* Success Banner */
              <div className="form-success-banner fade-in">
                <h3>Thank You!</h3>
                <p>
                  Your message has been sent successfully. A customer support representative will get back to you within 24 hours.
                </p>
                <button 
                  onClick={() => setIsSubmitted(false)} 
                  className="btn btn-primary" 
                  style={{ marginTop: '20px' }}
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              /* Actual Form Card */
              <form onSubmit={handleSubmit} className="contact-form-card" noValidate>
                <h2>Send a Message</h2>

                {/* Name */}
                <div className={`form-group ${errors.name ? 'has-error' : ''}`}>
                  <label htmlFor="name" className="form-label">Full Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="form-input"
                    placeholder="Enter your name"
                  />
                  {errors.name && <p className="form-error-msg">{errors.name}</p>}
                </div>

                {/* Email */}
                <div className={`form-group ${errors.email ? 'has-error' : ''}`}>
                  <label htmlFor="email" className="form-label">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="form-input"
                    placeholder="you@example.com"
                  />
                  {errors.email && <p className="form-error-msg">{errors.email}</p>}
                </div>

                {/* Message */}
                <div className={`form-group ${errors.message ? 'has-error' : ''}`}>
                  <label htmlFor="message" className="form-label">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    className="form-textarea"
                    placeholder="How can we help you?"
                  />
                  {errors.message && <p className="form-error-msg">{errors.message}</p>}
                </div>

                {/* Submit button */}
                <button type="submit" className="btn btn-primary btn-submit">
                  Send Message
                </button>
              </form>
            )}
          </div>

          {/* Right Panel: Address & Info Details */}
          <div className="contact-info-panel">
            <div className="info-section">
              <h2>Contact Info</h2>
              <div className="info-list">
                {/* Email */}
                <div className="info-item">
                  <div className="info-icon-wrapper">
                    <Mail size={18} />
                  </div>
                  <div>
                    <h4 className="info-title">Email Us</h4>
                    <p className="info-value">support@aurawear.com</p>
                    <p className="info-value">press@aurawear.com</p>
                  </div>
                </div>

                {/* Phone */}
                <div className="info-item">
                  <div className="info-icon-wrapper">
                    <Phone size={18} />
                  </div>
                  <div>
                    <h4 className="info-title">Call Us</h4>
                    <p className="info-value">+1 (555) 902-3847</p>
                    <p className="info-value">Mon - Fri: 9:00 AM - 6:00 PM EST</p>
                  </div>
                </div>

                {/* Address */}
                <div className="info-item">
                  <div className="info-icon-wrapper">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <h4 className="info-title">Our Studio</h4>
                    <p className="info-value">482 Mercer St, Suite 4A</p>
                    <p className="info-value">New York, NY 10003</p>
                  </div>
                </div>

                {/* Hours */}
                <div className="info-item">
                  <div className="info-icon-wrapper">
                    <Clock size={18} />
                  </div>
                  <div>
                    <h4 className="info-title">Support Hours</h4>
                    <p className="info-value">Monday - Friday: 9 AM - 6 PM EST</p>
                    <p className="info-value">Saturday - Sunday: Closed</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Map Mockup */}
            <div className="map-mockup">
              <div className="map-card">
                AURA Studio NYC
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
