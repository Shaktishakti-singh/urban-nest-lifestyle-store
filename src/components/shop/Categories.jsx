import { Link } from 'react-router-dom';
import { categories } from '../../data/products';
import './Categories.css';

const Categories = () => {
  // We'll skip the 'All' category and provide some representative images
  const displayCategories = categories.filter(c => c !== 'All').map(name => {
    let image = '';
    switch(name) {
      case 'Home Décor': image = 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=600'; break;
      case 'Gifts': image = 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&q=80&w=600'; break;
      case 'Stationery': image = 'https://images.unsplash.com/photo-1586075010923-2dd4570fb338?auto=format&fit=crop&q=80&w=600'; break;
      case 'Lifestyle': image = 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&q=80&w=600'; break;
      case 'Household': image = 'https://images.unsplash.com/photo-1584985552382-72120bba28ee?auto=format&fit=crop&q=80&w=600'; break;
      default: image = 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&q=80&w=600';
    }
    return { name, image };
  });

  return (
    <section className="section categories-section">
      <div className="container">
        <div className="section-header text-center">
          <h2 className="section-title">Shop by Category</h2>
          <p className="section-subtitle">Find exactly what you're looking for.</p>
        </div>
        
        <div className="categories-grid">
          {displayCategories.map(category => (
            <Link 
              key={category.name} 
              to={`/products?category=${encodeURIComponent(category.name)}`}
              className="category-card"
            >
              <div className="category-image-wrapper">
                <img src={category.image} alt={category.name} loading="lazy" />
                <div className="category-overlay">
                  <h3>{category.name}</h3>
                  <span className="btn btn-secondary category-btn">Explore</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;
