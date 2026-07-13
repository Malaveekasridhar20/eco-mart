import React, { useState } from 'react';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import SectionHeader from '../ui/SectionHeader';

import catPhone      from '../../assets/categories/cat-phone.png';
import catComputer   from '../../assets/categories/cat-computer.png';
import catSmartWatch from '../../assets/categories/cat-smartwatch.png';
import catCamera     from '../../assets/categories/cat-camera.png';
import catHeadphone  from '../../assets/categories/cat-headphone.png';
import catGaming     from '../../assets/categories/cat-gaming.png';

import './BrowseByCategory.css';

const categoriesData = [
  { id: 'phones',      name: 'Phones',      img: catPhone },
  { id: 'computers',   name: 'Computers',   img: catComputer },
  { id: 'smartwatch',  name: 'SmartWatch',  img: catSmartWatch },
  { id: 'camera',      name: 'Camera',      img: catCamera },
  { id: 'headphones',  name: 'HeadPhones',  img: catHeadphone },
  { id: 'gaming',      name: 'Gaming',      img: catGaming },
];

const BrowseByCategory = () => {
  const [activeId, setActiveId] = useState(null);

  const handleClick = (id) => setActiveId(prev => prev === id ? null : id);

  const navButtons = (
    <div className="d-flex align-items-center gap-2">
      <button className="btn-outline-dark-nav" aria-label="Previous categories">
        <FiChevronLeft size={18} />
      </button>
      <button className="btn-outline-dark-nav" aria-label="Next categories">
        <FiChevronRight size={18} />
      </button>
    </div>
  );

  return (
    <section
      className="category-section section-padding"
      aria-labelledby="category-title"
      id="categories"
    >
      <div className="page-section-inner">
        <SectionHeader
          subtitle="Categories"
          title="Browse By Category"
          action={navButtons}
        />

        <div className="category-grid">
          {categoriesData.map((cat) => {
            const isActive = activeId === cat.id;
            return (
              <button
                key={cat.id}
                className={`category-card ${isActive ? 'active' : ''}`}
                onClick={() => handleClick(cat.id)}
                aria-label={`Browse ${cat.name}`}
                aria-pressed={isActive}
                id={`category-${cat.id}`}
              >
                <div className="category-icon-wrap">
                  <img
                    src={cat.img}
                    alt={cat.name}
                    className="category-img"
                    draggable={false}
                  />
                </div>
                <span className="category-name">{cat.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      <hr className="section-divider mt-5" />
    </section>
  );
};

export default BrowseByCategory;
