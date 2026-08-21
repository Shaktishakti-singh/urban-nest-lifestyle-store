import { useState, useEffect } from 'react';
import { Send, MapPin, Phone, Mail, CheckCircle, AlertCircle } from 'lucide-react';
import './ContactPage.css';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    category: 'General Question',
    message: ''
  });
  const [status, setStatus] = useState('idle'); // idle, loading, success, error

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');

    const webhookUrl = import.meta.env.VITE_N8N_QUERY_WEBHOOK_URL;
    
    // If webhook URL is missing, simulate a success for demo purposes
    if (!webhookUrl) {
      setTimeout(() => {
        setStatus('success');
        setFormData({ name: '', email: '', phone: '', category: 'General Question', message: '' });
      }, 1000);
      return;
    }

    try {
      const response = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', phone: '', category: 'General Question', message: '' });
      } else {
        setStatus('error');
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      setStatus('error');
    }
  };

  return (
    <div className="contact-page" style={{ paddingTop: 'var(--header-height)' }}>
      <div className="container contact-container">
        
        <div className="contact-info">
          <h1 className="section-title">Get in Touch</h1>
          <p className="section-subtitle">We'd love to hear from you. Send us a message and we'll respond as soon as possible.</p>
          
          <div className="info-cards">
            <div className="info-card">
              <MapPin className="info-icon" size={24} />
              <div>
                <h3>Visit Us</h3>
                <p>Local Lifestyle Store, Jaipur, Rajasthan</p>
                <p className="timings">Mon-Sat: 10:00 AM - 8:00 PM</p>
              </div>
            </div>
            
            <div className="info-card">
              <Phone className="info-icon" size={24} />
              <div>
                <h3>Call Us</h3>
                <p>+91 98765 43210 (Demo)</p>
              </div>
            </div>
            
            <div className="info-card">
              <Mail className="info-icon" size={24} />
              <div>
                <h3>Email Us</h3>
                <p>hello@urbannest.demo.com</p>
              </div>
            </div>
          </div>
        </div>

        <div className="contact-form-wrapper">
          <div className="form-card">
            <h2>Send a Query</h2>
            
            {status === 'success' ? (
              <div className="success-state">
                <CheckCircle size={48} className="success-icon" />
                <h3>Thank you!</h3>
                <p>Your query has been submitted successfully. Our team will get back to you shortly.</p>
                <button className="btn btn-primary mt-4" onClick={() => setStatus('idle')}>
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="contact-form">
                {status === 'error' && (
                  <div className="error-banner">
                    <AlertCircle size={20} />
                    <span>Failed to submit. Please check your connection or try again later.</span>
                  </div>
                )}
                
                <div className="input-group">
                  <label htmlFor="name">Full Name *</label>
                  <input 
                    type="text" 
                    id="name" 
                    name="name" 
                    required 
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                  />
                </div>
                
                <div className="form-row">
                  <div className="input-group">
                    <label htmlFor="email">Email Address *</label>
                    <input 
                      type="email" 
                      id="email" 
                      name="email" 
                      required 
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="john@example.com"
                    />
                  </div>
                  <div className="input-group">
                    <label htmlFor="phone">Phone Number</label>
                    <input 
                      type="tel" 
                      id="phone" 
                      name="phone" 
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+91..."
                    />
                  </div>
                </div>

                <div className="input-group">
                  <label htmlFor="category">Query Category *</label>
                  <select 
                    id="category" 
                    name="category" 
                    value={formData.category}
                    onChange={handleChange}
                  >
                    <option value="Product Question">Product Question</option>
                    <option value="Order Question">Order Question</option>
                    <option value="Delivery">Delivery</option>
                    <option value="Store Information">Store Information</option>
                    <option value="General Question">General Question</option>
                  </select>
                </div>

                <div className="input-group">
                  <label htmlFor="message">Message *</label>
                  <textarea 
                    id="message" 
                    name="message" 
                    rows="4" 
                    required 
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="How can we help you?"
                  ></textarea>
                </div>

                <button 
                  type="submit" 
                  className="btn btn-primary submit-btn"
                  disabled={status === 'loading'}
                >
                  {status === 'loading' ? 'Submitting...' : (
                    <>Submit Query <Send size={18} /></>
                  )}
                </button>
                
                {!import.meta.env.VITE_N8N_QUERY_WEBHOOK_URL && (
                  <p className="demo-note mt-4" style={{fontSize: '0.8rem', color: 'var(--text-light)', textAlign: 'center'}}>
                    Note: Using simulated submission (Webhook URL not configured).
                  </p>
                )}
              </form>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};

export default ContactPage;
