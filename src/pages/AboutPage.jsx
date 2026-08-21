import About from '../components/home/About';
import { useEffect } from 'react';

const AboutPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div style={{ paddingTop: 'var(--header-height)' }}>
      <About />
      <div className="container section">
        <h2 className="section-title text-center">Our Story</h2>
        <div style={{ maxWidth: '800px', margin: '0 auto', fontSize: '1.1rem', color: 'var(--text-secondary)' }}>
          <p className="mb-4">
            UrbanNest started with a simple idea: that everyday objects shouldn't just be functional, they should bring a small moment of joy to your routine. 
          </p>
          <p className="mb-4">
            As a local lifestyle store, we take pride in knowing our customers and curating collections that match their tastes. Whether you're looking to refresh a corner of your home, find the perfect gift for a loved one, or simply treat yourself to a beautiful new journal, we're here to help you find it.
          </p>
          <p>
            This website is a demonstration project showing how local businesses can create a premium digital presence while maintaining their neighborhood charm.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
