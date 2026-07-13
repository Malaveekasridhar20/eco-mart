import React from 'react';
import { FiX } from 'react-icons/fi';
import { FaHeart } from 'react-icons/fa';
import './CartDrawer.css';

const WishlistDrawer = ({ wishlistItems, onClose, onRemove, onAddToCart }) => (
  <>
    <div className="drawer-overlay" onClick={onClose} />
    <div className="drawer" role="dialog" aria-label="Wishlist">
      <div className="drawer-header">
        <h2 className="drawer-title">Wishlist ({wishlistItems.length})</h2>
        <button className="drawer-close" onClick={onClose} aria-label="Close wishlist">
          <FiX size={22} />
        </button>
      </div>

      <div className="drawer-body">
        {wishlistItems.length === 0 ? (
          <p className="drawer-empty">Your wishlist is empty.</p>
        ) : (
          wishlistItems.map((item) => (
            <div key={item.id} className="drawer-item">
              <img src={item.image} alt={item.name} className="drawer-item-img" />
              <div className="drawer-item-info">
                <p className="drawer-item-name">{item.name}</p>
                <p className="drawer-item-price">${item.price}</p>
              </div>
              <button
                className="drawer-item-remove"
                onClick={() => onRemove(item)}
                aria-label={`Remove ${item.name} from wishlist`}
              >
                <FaHeart size={16} color="#DB4444" />
              </button>
            </div>
          ))
        )}
      </div>

      {wishlistItems.length > 0 && (
        <div className="drawer-footer">
          <button
            className="drawer-checkout-btn"
            onClick={() => { wishlistItems.forEach(onAddToCart); onClose(); }}
          >
            Add All to Cart
          </button>
        </div>
      )}
    </div>
  </>
);

export default WishlistDrawer;
