import React from 'react';
import { FiX } from 'react-icons/fi';
import './CartDrawer.css';

const CartDrawer = ({ cartItems, onClose, onRemove }) => {
  const total = cartItems.reduce((sum, item) => sum + item.price, 0);

  return (
    <>
      <div className="drawer-overlay" onClick={onClose} />
      <div className="drawer" role="dialog" aria-label="Shopping cart">
        <div className="drawer-header">
          <h2 className="drawer-title">Cart ({cartItems.length})</h2>
          <button className="drawer-close" onClick={onClose} aria-label="Close cart">
            <FiX size={22} />
          </button>
        </div>

        <div className="drawer-body">
          {cartItems.length === 0 ? (
            <p className="drawer-empty">Your cart is empty.</p>
          ) : (
            cartItems.map((item, idx) => (
              <div key={`${item.id}-${idx}`} className="drawer-item">
                <img src={item.image} alt={item.name} className="drawer-item-img" />
                <div className="drawer-item-info">
                  <p className="drawer-item-name">{item.name}</p>
                  <p className="drawer-item-price">${item.price}</p>
                </div>
                <button
                  className="drawer-item-remove"
                  onClick={() => onRemove(idx)}
                  aria-label={`Remove ${item.name}`}
                >
                  <FiX size={16} />
                </button>
              </div>
            ))
          )}
        </div>

        {cartItems.length > 0 && (
          <div className="drawer-footer">
            <div className="drawer-total">
              <span>Total</span>
              <span>${total}</span>
            </div>
            <button className="drawer-checkout-btn">Proceed to Checkout</button>
          </div>
        )}
      </div>
    </>
  );
};

export default CartDrawer;
