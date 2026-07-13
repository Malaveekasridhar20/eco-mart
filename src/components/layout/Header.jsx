import React, { useState } from 'react';
import { FiSearch, FiShoppingCart, FiMenu, FiX } from 'react-icons/fi';
import { FaHeart, FaRegHeart } from 'react-icons/fa';
import './Header.css';

const Header = ({ cartCount = 0, wishlistCount = 0, onCartClick, onWishlistClick }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Home', href: '#', active: true },
    { label: 'Contact', href: '#contact' },
    { label: 'About', href: '#about' },
    { label: 'Sign Up', href: '#signup' },
  ];

  return (
    <header className="header-main" role="banner">

      {/* ── Main header row ── */}
      <div className="header-container">

        {/* Logo — Inter 700, 24px, letter-spacing 3%, 116×24px */}
        <a href="#" className="header-logo" aria-label="Eco-Mart Home">
          Eco-Mart
        </a>

        {/* Desktop Nav */}
        <nav
          className="header-nav d-none d-lg-flex"
          aria-label="Main navigation"
        >
          {navLinks.map((link) => (
            <a key={link.label} href={link.href} className={`header-nav-link${link.active ? ' active' : ''}`}>
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right section: Search + Icons */}
        <div className="header-right">

          {/* Search Box — 243×38px, #F5F5F5, border-radius 4px, padding 7/12/7/20 */}
          <div className="header-search d-none d-md-flex" role="search">
            <input
              type="search"
              className="search-input"
              placeholder="What are you looking for?"
              aria-label="Search products"
              id="header-search-input"
            />
            <button className="search-btn" aria-label="Search">
              <FiSearch size={20} />
            </button>
          </div>

          {/* Wishlist */}
          <button
            className="header-icon-btn"
            aria-label="View wishlist"
            title="Wishlist"
            id="header-wishlist-btn"
            onClick={onWishlistClick}
          >
            {wishlistCount > 0
              ? <FaHeart size={22} style={{ fill: '#DB4444', color: '#DB4444' }} />
              : <FaRegHeart size={22} style={{ fill: '#000000', color: '#000000' }} />}
            {wishlistCount > 0 && <span className="cart-badge">{wishlistCount}</span>}
          </button>

          {/* Cart */}
          <button
            className="header-icon-btn cart-btn"
            aria-label="View cart"
            title="Cart"
            id="header-cart-btn"
            onClick={onCartClick}
          >
            <FiShoppingCart size={22} />
            {cartCount > 0 && <span className="cart-badge" aria-label={`${cartCount} items in cart`}>{cartCount}</span>}
          </button>

          {/* Mobile Hamburger */}
          <button
            className="hamburger d-flex d-lg-none"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            id="header-menu-toggle"
          >
            {menuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>
      </div>

      {/* ── Mobile Search ── */}
      <div className="mobile-search d-flex d-md-none" role="search">
        <div className="header-search" style={{ width: '100%' }}>
          <input
            type="search"
            className="search-input"
            placeholder="Search products..."
            aria-label="Search products"
            id="mobile-search-input"
          />
          <button className="search-btn" aria-label="Search">
            <FiSearch size={18} />
          </button>
        </div>
      </div>

      {/* ── Mobile Nav ── */}
      <nav
        className={`mobile-nav d-lg-none ${menuOpen ? 'open' : ''}`}
        aria-label="Mobile navigation"
        aria-hidden={!menuOpen}
      >
        {navLinks.map((link) => (
          <a
            key={link.label}
            href={link.href}
            className="mobile-nav-link"
            onClick={() => setMenuOpen(false)}
          >
            {link.label}
          </a>
        ))}
      </nav>

      {/* Bottom border */}
      <hr className="section-divider" style={{ margin: 0 }} />
    </header>
  );
};

export default Header;
