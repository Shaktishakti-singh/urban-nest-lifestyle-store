import { useParams, Link, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { useCart } from '../hooks/useCart';
import { products } from '../data/products';
import { ShoppingCart, MessageCircle, Star, ArrowLeft } from 'lucide-react';
import './ProductDetails.css';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    const foundProduct = products.find(p => p.id === id);
    if (foundProduct) {
      setProduct(foundProduct);
    }
  }, [id]);

  if (!product) {
    return (
      <div className="section container" style={{ minHeight: '60vh', marginTop: 'var(--header-height)' }}>
        <h2>Product not found</h2>
        <Link to="/products" className="btn btn-secondary mt-4">Return to Products</Link>
      </div>
    );
  }

  return (
    <div className="product-details-page" style={{ paddingTop: 'calc(var(--header-height) + 2rem)' }}>
      <div className="container">
        <button onClick={() => navigate(-1)} className="back-link">
          <ArrowLeft size={20} /> Back to Products
        </button>
        
        <div className="product-details-layout">
          <div className="product-image-section">
            <img src={product.image} alt={product.name} className="product-main-image" />
          </div>
          
          <div className="product-info-section">
            <div className="product-meta">
              <span className="product-category-label">{product.category}</span>
              <div className="product-rating-label">
                <Star size={16} fill="currentColor" className="star-icon" />
                <span>{product.rating}</span>
              </div>
            </div>
            
            <h1 className="product-title-large">{product.name}</h1>
            <p className="product-price-large">₹{product.price}</p>
            
            <div className="product-description-full">
              <h3>Description</h3>
              <p>{product.description}</p>
            </div>
            
            <div className="product-availability">
              <span className="status-dot available"></span>
              In Stock and ready to ship
            </div>
            
            <div className="product-actions-large">
              <button 
                className="btn btn-primary btn-full"
                onClick={() => addToCart(product)}
              >
                <ShoppingCart size={20} /> Add to Cart
              </button>
              
              <Link 
                to={`/contact?category=Product Question&product=${encodeURIComponent(product.name)}`} 
                className="btn btn-secondary btn-full"
              >
                <MessageCircle size={20} /> Ask About Product
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
