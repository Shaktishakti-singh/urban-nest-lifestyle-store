import { Star } from 'lucide-react';
import './Testimonials.css';

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: "Priya Sharma",
      review: "Absolutely love the ceramic vases I bought here. They look so premium but the prices were very reasonable. Will definitely shop here again for gifts!",
      rating: 5
    },
    {
      id: 2,
      name: "Rahul Verma",
      review: "The stationery collection is incredible. I bought a premium journal and the paper quality is top-notch. Customer service was also very helpful.",
      rating: 5
    },
    {
      id: 3,
      name: "Anita Desai",
      review: "UrbanNest has become my go-to place for home decor. The lifestyle storage baskets completely transformed my living room aesthetic.",
      rating: 4
    }
  ];

  return (
    <section className="section testimonials-section">
      <div className="container">
        <div className="section-header text-center">
          <h2 className="section-title">What Our Customers Say</h2>
          <p className="section-subtitle">Real experiences from our wonderful community.</p>
        </div>
        
        <div className="testimonials-grid">
          {testimonials.map(testimonial => (
            <div key={testimonial.id} className="testimonial-card">
              <div className="testimonial-stars">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    size={16} 
                    className={i < testimonial.rating ? "star-filled" : "star-empty"} 
                    fill={i < testimonial.rating ? "currentColor" : "none"}
                  />
                ))}
              </div>
              <p className="testimonial-review">"{testimonial.review}"</p>
              <h4 className="testimonial-name">— {testimonial.name}</h4>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
