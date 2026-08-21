import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone, ExternalLink } from 'lucide-react';
import './Footer.css';
import { categories } from '../../data/products';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-brand">
          <Link to="/" className="footer-logo">
            UrbanNest
          </Link>
          <p className="footer-tagline">Little Things. Beautiful Living.</p>
          <div className="footer-social">
            <a href="#" aria-label="Facebook"><ExternalLink size={20} /></a>
            <a href="#" aria-label="Instagram"><ExternalLink size={20} /></a>
            <a href="#" aria-label="Twitter"><ExternalLink size={20} /></a>
          </div>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/products">All Products</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        <div className="footer-categories">
          <h3>Categories</h3>
          <ul>
            {categories.filter(c => c !== 'All').slice(0, 4).map(category => (
              <li key={category}>
                <Link to={`/products?category=${encodeURIComponent(category)}`}>
                  {category}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-contact">
          <h3>Contact Us</h3>
          <ul>
            <li>
              <MapPin size={16} />
              <span>Local Lifestyle Store, Jaipur, Rajasthan</span>
            </li>
            <li>
              <Phone size={16} />
              <span>+91 98765 43210 (Demo)</span>
            </li>
            <li>
              <Mail size={16} />
              <span>hello@urbannest.demo.com</span>
            </li>
          </ul>
        </div>
      </div>
      
      <div className="footer-bottom">
        <div className="container">
          <p>&copy; 2026 UrbanNest Lifestyle Store. Demo project.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
