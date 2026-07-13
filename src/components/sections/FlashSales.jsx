import React, { useState } from 'react';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import SectionHeader from '../ui/SectionHeader';
import '../ui/SectionHeader.css';
import CountdownTimer from '../ui/CountdownTimer';
import ProductCard from '../ui/ProductCard';
import { flashSaleProducts } from '../../data/products';
import './FlashSales.css';

const FlashSales = ({ addToCart, toggleWishlist, wishlistItems }) => {
  const [startIdx, setStartIdx] = useState(0);
  const visibleCount = 4;

  const handlePrev = () => {
    setStartIdx(prev => Math.max(0, prev - 1));
  };

  const handleNext = () => {
    setStartIdx(prev =>
      Math.min(flashSaleProducts.length - visibleCount, prev + 1)
    );
  };

  const visibleProducts = flashSaleProducts.slice(startIdx, startIdx + visibleCount);

  const navButtons = (
    <div className="d-flex align-items-center gap-2">
      <button
        className="btn-outline-dark-nav"
        onClick={handlePrev}
        disabled={startIdx === 0}
        aria-label="Previous flash sale products"
      >
        <FiChevronLeft size={18} />
      </button>
      <button
        className="btn-outline-dark-nav"
        onClick={handleNext}
        disabled={startIdx >= flashSaleProducts.length - visibleCount}
        aria-label="Next flash sale products"
      >
        <FiChevronRight size={18} />
      </button>
    </div>
  );

  return (
    <section className="flash-sales-section section-padding" aria-labelledby="flash-sales-title" id="flash-sales">
      <div className="page-section-inner">
        {/* Header Row */}
        <div className="flash-sales-header d-flex align-items-end justify-content-between flex-wrap gap-3 mb-4">
          <div>
            <p className="sh-subtitle mb-2">Today's</p>
            <div className="d-flex align-items-center gap-4 flex-wrap">
              <h2 className="sh-title mb-0" id="flash-sales-title">Flash Sales</h2>
              <CountdownTimer totalSeconds={436800} variant="bar" />
            </div>
          </div>
          {navButtons}
        </div>

        {/* Products Carousel */}
        <div className="flash-products-grid">
          {visibleProducts.map((product) => (
            <div key={product.id} className="flash-product-item">
              <ProductCard product={product} showDiscount={true} addToCart={addToCart} toggleWishlist={toggleWishlist} wishlistItems={wishlistItems} />
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-5">
          <a href="#" className="btn-primary-red" role="button">
            View All Products
          </a>
        </div>
      </div>

      <hr className="section-divider mt-5" />
    </section>
  );
};

export default FlashSales;
