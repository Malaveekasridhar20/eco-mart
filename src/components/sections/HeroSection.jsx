import React from 'react';
import { FiChevronRight } from 'react-icons/fi';
import { sidebarCategories } from '../../data/products';
import appleLogo from '../../assets/apple-logo-white.png';
import heroPhones from '../../assets/hero-phones.png';
import './HeroSection.css';

const HeroSection = () => {
  return (
    <section className="hero-section" aria-labelledby="hero-title">
      <div className="hero-outer">

        {/* ── Sidebar Category Navigation ── */}
        <nav className="sidebar-nav d-none d-md-flex" aria-label="Product categories">
          <ul>
            {sidebarCategories.map((cat, idx) => (
              <li key={idx}>
                <a href="#" className="sidebar-cat-link">
                  <span>{cat}</span>
                  <FiChevronRight size={14} className="sidebar-arrow" />
                </a>
              </li>
            ))}
          </ul>
          {/* Vertical divider */}
          <div className="sidebar-divider" aria-hidden="true" />
        </nav>

        {/* ── Hero Banner ── */}
        <div className="hero-banner-wrap">
          <div className="hero-banner">
            {/* Left Content Side */}
            <div className="hero-banner-content">
              <div className="hero-banner-brand">
                <img src={appleLogo} alt="Apple" className="hero-apple-logo" />
                <span className="hero-brand-name">iPhone 14 Series</span>
              </div>
              <h1 className="hero-banner-title" id="hero-title">
                Up to 10%<br />off Voucher
              </h1>
              <a href="#" className="hero-shopnow-btn" aria-label="Shop iPhone 14 Series">
                <span>Shop Now</span>
                <span className="hero-shopnow-arrow" aria-hidden="true">→</span>
              </a>
            </div>

            {/* Right Phone Image */}
            <img
              src={heroPhones}
              alt="iPhone 14 Pro Max"
              className="hero-phones-img"
            />

            {/* Slider dots overlay */}
            <div className="hero-dots" role="tablist" aria-label="Slide navigation">
              <span className="dot" role="tab" aria-selected="false" aria-label="Slide 1" />
              <span className="dot" role="tab" aria-selected="false" aria-label="Slide 2" />
              <span className="dot active" role="tab" aria-selected="true" aria-label="Slide 3 (current)" />
              <span className="dot" role="tab" aria-selected="false" aria-label="Slide 4" />
              <span className="dot" role="tab" aria-selected="false" aria-label="Slide 5" />
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default HeroSection;
