import React, { useState } from 'react';
import { FaHeart, FaRegHeart } from 'react-icons/fa';
import { FiEye } from 'react-icons/fi';
import StarRating from './StarRating';
import './ProductCard.css';

/**
 * ProductCard - Reusable e-commerce product card
 * @param {object} product - Product data
 * @param {boolean} showDiscount - Whether to show the discount badge
 */
const ProductCard = ({ product, showDiscount = false, addToCart, toggleWishlist, wishlistItems = [] }) => {
  const [cartAdded, setCartAdded] = useState(false);
  const isWishlisted = wishlistItems.some(p => p.id === product.id);

  const handleAddToCart = () => {
    if (addToCart) addToCart(product);
    setCartAdded(true);
    setTimeout(() => setCartAdded(false), 1500);
  };

  const handleWishlist = () => {
    if (toggleWishlist) toggleWishlist(product);
  };

  return (
    <div className="product-card">
      {/* Image Area */}
      <div className="product-card-image-wrap">
        {/* Badges */}
        <div className="product-card-badges">
          {showDiscount && product.discount && (
            <span className="badge-discount">-{product.discount}%</span>
          )}
          {product.isNew && (
            <span className="badge-new">NEW</span>
          )}
        </div>

        {/* Action Icons */}
        <div className="product-card-actions">
          <button
            className="action-icon"
            onClick={handleWishlist}
            aria-label="Add to wishlist"
            title="Add to wishlist"
          >
            {isWishlisted
              ? <FaHeart size={16} style={{ fill: '#DB4444', color: '#DB4444' }} />
              : <FaRegHeart size={16} style={{ fill: '#000000', color: '#000000' }} />}
          </button>
          <button
            className="action-icon"
            aria-label="Quick view"
            title="Quick view"
          >
            <FiEye size={16} />
          </button>
        </div>

        {/* Product Image */}
        <img
          src={product.image}
          alt={product.name}
          className="product-image"
          loading="lazy"
        />

        {/* Add to Cart Overlay */}
        <button
          className={`btn-add-to-cart ${cartAdded ? 'added' : ''}`}
          onClick={handleAddToCart}
          aria-label={`Add ${product.name} to cart`}
        >
          {cartAdded ? '✓ Added!' : 'Add To Cart'}
        </button>
      </div>

      {/* Product Info */}
      <div className="product-card-info">
        <h3 className="product-name">{product.name}</h3>
        <div className="product-price-row">
          <span className="price-current">${product.price}</span>
          {product.originalPrice && (
            <span className="price-original">${product.originalPrice}</span>
          )}
        </div>
        <StarRating rating={product.rating} reviews={product.reviews} />

        {/* Color Swatches */}
        {product.colors && product.colors.length > 0 && (
          <div className="product-colors mt-2">
            {product.colors.map((color, idx) => (
              <span
                key={idx}
                className="color-swatch"
                style={{ backgroundColor: color }}
                aria-label={`Color option ${idx + 1}`}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductCard;
