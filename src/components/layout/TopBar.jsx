import React from 'react';
import { FiChevronDown } from 'react-icons/fi';
import './TopBar.css';

const TopBar = () => {
  return (
    <div className="topbar" role="banner" aria-label="Promotional announcement">
      <div className="topbar-inner">
        {/* Center Promo Text */}
        <p className="topbar-message">
          Summer Sale For All Swim Suits And Free Express Delivery – OFF 50%!
          <a href="#" className="topbar-shopnow">ShopNow</a>
        </p>

        {/* Language Selector — positioned right, slightly inset */}
        <div className="topbar-lang-wrap">
          <span className="topbar-lang">
            English <FiChevronDown size={14} />
          </span>
        </div>
      </div>
    </div>
  );
};

export default TopBar;
