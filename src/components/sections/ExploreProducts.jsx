import React from 'react';
import SectionHeader from '../ui/SectionHeader';
import ProductCard from '../ui/ProductCard';
import { exploreProducts } from '../../data/products';
import arrowLeftImg from '../../assets/icon-arrow-left-black.png';
import arrowRightImg from '../../assets/icon-arrow-right-black.png';
import './ExploreProducts.css';

const ExploreProducts = ({ addToCart, toggleWishlist, wishlistItems }) => {
  const navButtons = (
    <div className="d-flex align-items-center gap-2">
      <button className="btn-outline-dark-nav" aria-label="Previous products">
        <img src={arrowLeftImg} alt="Previous" className="nav-arrow-img" />
      </button>
      <button className="btn-outline-dark-nav" aria-label="Next products">
        <img src={arrowRightImg} alt="Next" className="nav-arrow-img" />
      </button>
    </div>
  );

  return (
    <section className="explore-section section-padding" aria-labelledby="explore-title" id="products">
      <div className="page-section-inner">
        <SectionHeader
          subtitle="Our Products"
          title="Explore Our Products"
          action={navButtons}
        />

        <div className="explore-grid">
          {exploreProducts.map((product) => (
            <div key={product.id}>
              <ProductCard product={product} showDiscount={!!product.discount} addToCart={addToCart} toggleWishlist={toggleWishlist} wishlistItems={wishlistItems} />
            </div>
          ))}
        </div>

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

export default ExploreProducts;
