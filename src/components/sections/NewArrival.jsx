import React from 'react';
import SectionHeader from '../ui/SectionHeader';

// Local images copied from user's downloads folder
import ps5Image from '../../assets/new-arrival-ps5.png';
import womanImage from '../../assets/new-arrival-woman.png';
import speakerImage from '../../assets/new-arrival-speaker.png';
import perfumeImage from '../../assets/new-arrival-perfume.png';

import './NewArrival.css';

const NewArrival = () => {
  return (
    <section className="new-arrival-section section-padding" aria-labelledby="new-arrival-title" id="new-arrival">
      <div className="page-section-inner">
        <SectionHeader subtitle="Featured" title="New Arrival" titleId="new-arrival-title" />

        <div className="new-arrival-grid">
          {/* Left Column: PlayStation 5 (570 x 600 px) */}
          <div className="arrival-card arrival-card--large">
            <img
              src={ps5Image}
              alt="PlayStation 5"
              className="arrival-img"
              loading="lazy"
            />
            <div className="arrival-info">
              <h3 className="arrival-title arrival-title--large">PlayStation 5</h3>
              <p className="arrival-desc">Black and White version of the PS5 coming out on sale.</p>
              <a href="#" className="arrival-link">Shop Now</a>
            </div>
          </div>

          {/* Right Column: Woman Collection + Bottom Row (Speakers + Perfume) */}
          <div className="arrival-right-col">
            {/* Women's Collections (570 x 284 px) */}
            <div className="arrival-card arrival-card--wide">
              <img
                src={womanImage}
                alt="Women's Collections"
                className="arrival-img"
                loading="lazy"
              />
              <div className="arrival-info">
                <h3 className="arrival-title arrival-title--wide">Women's Collections</h3>
                <p className="arrival-desc">Featured woman collections that give you another vibe.</p>
                <a href="#" className="arrival-link">Shop Now</a>
              </div>
            </div>

            {/* Bottom Row: Speakers (270 x 284 px) + Perfume (270 x 284 px) */}
            <div className="arrival-bottom-row">
              {/* Speakers */}
              <div className="arrival-card arrival-card--small">
                <img
                  src={speakerImage}
                  alt="Speakers"
                  className="arrival-img"
                  loading="lazy"
                />
                <div className="arrival-info">
                  <h3 className="arrival-title arrival-title--small">Speakers</h3>
                  <p className="arrival-desc">Amazon wireless speakers</p>
                  <a href="#" className="arrival-link">Shop Now</a>
                </div>
              </div>

              {/* Perfume */}
              <div className="arrival-card arrival-card--small">
                <img
                  src={perfumeImage}
                  alt="Perfume"
                  className="arrival-img"
                  loading="lazy"
                />
                <div className="arrival-info">
                  <h3 className="arrival-title arrival-title--small">Perfume</h3>
                  <p className="arrival-desc">GUCCI INTENSE OUD EDP</p>
                  <a href="#" className="arrival-link">Shop Now</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NewArrival;
