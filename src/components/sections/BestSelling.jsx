import React from 'react';
import SectionHeader from '../ui/SectionHeader';
import ProductCard from '../ui/ProductCard';
import { bestSellingProducts } from '../../data/products';
import './BestSelling.css';

const BestSelling = ({ addToCart, toggleWishlist, wishlistItems }) => {
  const viewAllBtn = (
    <a href="#" className="btn-primary-red" role="button">
      View All
    </a>
  );

  return (
    <section className="best-selling-section section-padding" aria-labelledby="best-selling-title" id="best-selling">
      <div className="page-section-inner">
        <SectionHeader
          subtitle="This Month"
          title="Best Selling Products"
          action={viewAllBtn}
        />

        <div className="best-selling-grid">
          {bestSellingProducts.map((product) => (
            <div key={product.id}>
              <ProductCard product={product} addToCart={addToCart} toggleWishlist={toggleWishlist} wishlistItems={wishlistItems} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BestSelling;
