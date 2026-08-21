import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle } from 'lucide-react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero">
      <div className="container hero-container">
        <div className="hero-content">
          <span className="hero-badge">Welcome to UrbanNest</span>
          <h1 className="hero-title">Little Things.<br />Beautiful Living.</h1>
          <p className="hero-subtitle">
            Thoughtfully selected lifestyle products for homes, gifting and everyday living. 
            Discover pieces that bring joy to your daily routines.
          </p>
          <div className="hero-actions">
            <Link to="/products" className="btn btn-primary btn-lg">
              Explore Products <ArrowRight size={20} />
            </Link>
            <Link to="/contact" className="btn btn-secondary btn-lg">
              Ask Us a Question <MessageCircle size={20} />
            </Link>
          </div>
        </div>
        <div className="hero-image-wrapper">
          <img 
            src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&q=80&w=1000" 
            alt="Beautiful home interior with lifestyle products" 
            className="hero-image"
          />
          <div className="hero-image-decoration"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
