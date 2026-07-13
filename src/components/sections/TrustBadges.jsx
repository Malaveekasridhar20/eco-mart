import React, { useState, useEffect } from 'react';
import './TrustBadges.css';

// Import custom PNG icons
import iconDelivery from '../../assets/icon-delivery.png';
import iconCustomerService from '../../assets/icon-customer-service.png';
import iconSecure from '../../assets/icon-secure.png';
import iconArrowUp from '../../assets/icon-arrow-up-new.png';

const badges = [
  {
    id: 1,
    img: iconDelivery,
    title: 'FREE AND FAST DELIVERY',
    description: 'Free delivery for all orders over $140',
  },
  {
    id: 2,
    img: iconCustomerService,
    title: '24/7 CUSTOMER SERVICE',
    description: 'Friendly 24/7 customer support',
  },
  {
    id: 3,
    img: iconSecure,
    title: 'MONEY BACK GUARANTEE',
    description: 'We return money within 30 days',
  },
];

const TrustBadges = () => {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <section className="trust-badges-section section-padding" aria-label="Trust and value propositions">
      <div className="page-section-inner position-relative">
        <div className="trust-badges-grid">
          {badges.map(({ id, img, title, description }) => (
            <div key={id} className="trust-badge" id={`trust-badge-${id}`}>
              <div className="trust-icon-wrap">
                <div className="trust-icon-inner">
                  <img src={img} alt={title} className="trust-icon-img" />
                </div>
              </div>
              <h3 className="trust-title">{title}</h3>
              <p className="trust-desc">{description}</p>
            </div>
          ))}
        </div>

        {/* Scroll to Top Button */}
        {showScrollTop && (
          <button
            className="scroll-to-top-btn"
            onClick={scrollToTop}
            aria-label="Scroll to top"
            title="Scroll to top"
            id="back-to-top-btn"
          >
            <img src={iconArrowUp} alt="Arrow Up" className="scroll-to-top-icon" />
          </button>
        )}
      </div>
    </section>
  );
};

export default TrustBadges;
