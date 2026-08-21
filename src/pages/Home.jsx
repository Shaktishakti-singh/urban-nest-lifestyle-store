import { useEffect } from 'react';
import Hero from '../components/home/Hero';
import TrustSection from '../components/home/TrustSection';
import About from '../components/home/About';
import Testimonials from '../components/home/Testimonials';
import Categories from '../components/shop/Categories';
import ProductGrid from '../components/shop/ProductGrid';
import { products } from '../data/products';

const Home = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="home-page" style={{ paddingTop: 'var(--header-height)' }}>
      <Hero />
      <TrustSection />
      <Categories />
      <div className="section container text-center" style={{ padding: '4rem 0' }}>
        <h2 className="section-title">Featured Products</h2>
        <p className="section-subtitle mb-4" style={{ marginBottom: '3rem' }}>Discover our most loved items.</p>
        <ProductGrid products={products.filter(p => p.featured)} />
      </div>
      <About />
      <Testimonials />
    </div>
  );
};

export default Home;
