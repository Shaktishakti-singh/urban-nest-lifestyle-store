import { ShieldCheck, Tags, HeartHandshake, Clock } from 'lucide-react';
import './TrustSection.css';

const TrustSection = () => {
  const highlights = [
    {
      icon: <ShieldCheck size={28} />,
      title: "Quality Products",
      desc: "Carefully curated lifestyle goods"
    },
    {
      icon: <Tags size={28} />,
      title: "Affordable Prices",
      desc: "Beautiful living within reach"
    },
    {
      icon: <HeartHandshake size={28} />,
      title: "Personalized Service",
      desc: "Friendly assistance for every need"
    },
    {
      icon: <Clock size={28} />,
      title: "Fast Support",
      desc: "Quick help for customer queries"
    }
  ];

  return (
    <section className="trust-section">
      <div className="container">
        <div className="trust-grid">
          {highlights.map((item, idx) => (
            <div key={idx} className="trust-card">
              <div className="trust-icon">{item.icon}</div>
              <div className="trust-content">
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustSection;
