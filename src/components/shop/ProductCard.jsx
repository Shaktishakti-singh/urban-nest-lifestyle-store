import { Link } from 'react-router-dom';
import { ShoppingCart } from 'lucide-react';
import { useCart } from '../../hooks/useCart';
import './ProductCard.css';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  return (
    <div className="product-card card">
      <Link to={`/products/${product.id}`} className="product-image-link">
        <div className="product-image-container">
          <img src={product.image} alt={product.name} className="product-image" loading="lazy" />
          <div className="product-category-badge">{product.category}</div>
        </div>
      </Link>
      <div className="product-details">
        <div className="product-header">
          <Link to={`/products/${product.id}`}>
            <h3 className="product-title">{product.name}</h3>
          </Link>
          <div className="product-price">₹{product.price}</div>
        </div>
        <p className="product-description">{product.description.substring(0, 60)}...</p>
        <div className="product-footer">
          <div className="product-rating">★ {product.rating}</div>
          <button 
            className="btn btn-primary add-to-cart-btn"
            onClick={(e) => {
              e.preventDefault();
              addToCart(product);
            }}
            aria-label="Add to cart"
          >
            <ShoppingCart size={18} /> Add
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
