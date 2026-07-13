import React from 'react';
import { FaStar, FaStarHalfAlt, FaRegStar } from 'react-icons/fa';

const StarRating = ({ rating, reviews, size = 14 }) => {
  const fullStars = Math.floor(rating);
  const hasHalf = rating % 1 >= 0.5;
  const emptyStars = 5 - fullStars - (hasHalf ? 1 : 0);

  return (
    <div className="star-rating d-flex align-items-center gap-1">
      <div className="stars d-flex">
        {[...Array(fullStars)].map((_, i) => (
          <FaStar key={`full-${i}`} size={size} color="#FFAD33" />
        ))}
        {hasHalf && <FaStarHalfAlt size={size} color="#FFAD33" />}
        {[...Array(emptyStars)].map((_, i) => (
          <FaRegStar key={`empty-${i}`} size={size} color="#FFAD33" />
        ))}
      </div>
      {reviews !== undefined && (
        <span className="review-count" style={{ color: '#7D8184', fontSize: '0.8rem' }}>
          ({reviews})
        </span>
      )}
    </div>
  );
};

export default StarRating;
