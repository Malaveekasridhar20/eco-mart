import React from 'react';
import CountdownTimer from '../ui/CountdownTimer';
import musicBannerBg from '../../assets/music-banner-bg.png';
import musicSpeaker from '../../assets/music-speaker.png';
import './PromoBanner.css';

const PromoBanner = () => {
  return (
    <section className="promo-banner-section section-padding" aria-label="Music experience promotion">
      <div className="page-section-inner">
        <div className="promo-banner" style={{ backgroundImage: `url(${musicBannerBg})` }}>

          {/* Dynamic Speaker Image — on mobile renders first (top), desktop positioned absolute right */}
          <img
            src={musicSpeaker}
            alt="JBL Speaker"
            className="promo-speaker-img"
          />

          {/* Left side: text + timer + button — on mobile renders below speaker */}
          <div className="promo-overlay-content">
            <div className="promo-text-block">
              <p className="promo-subtitle">Categories</p>
              <h2 className="promo-title">Enhance Your<br />Music Experience</h2>
            </div>
            <CountdownTimer totalSeconds={459780} variant="circle" />
            <a href="#" className="promo-btn" role="button" id="promo-buy-now-btn">
              Buy Now!
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PromoBanner;
