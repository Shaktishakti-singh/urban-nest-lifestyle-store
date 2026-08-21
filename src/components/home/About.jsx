import { Link } from 'react-router-dom';
import './About.css';

const About = () => {
  return (
    <section className="section about-section">
      <div className="container about-container">
        <div className="about-image-wrapper">
          <img 
            src="https://images.unsplash.com/photo-1555529771-835f59fc5efe?auto=format&fit=crop&q=80&w=800" 
            alt="UrbanNest shop interior" 
            className="about-image"
          />
        </div>
        <div className="about-content">
          <h2 className="section-title">About UrbanNest</h2>
          <p className="about-text">
            UrbanNest is a local lifestyle store bringing together useful, beautiful and thoughtful products for homes, gifting and everyday life.
          </p>
          <p className="about-text">
            We believe that the little things in our daily environment profoundly impact our wellbeing. That's why we carefully source quality items that combine functionality with elegant design, offering an elevated lifestyle without the premium price tag.
          </p>
          <div className="about-features">
            <div className="feature">
              <h4>Curated Collection</h4>
              <p>Hand-picked for quality and style</p>
            </div>
            <div className="feature">
              <h4>Local Heart</h4>
              <p>Proudly serving our local community</p>
            </div>
          </div>
          <Link to="/about" className="btn btn-secondary">Read Our Full Story</Link>
        </div>
      </div>
    </section>
  );
};

export default About;
