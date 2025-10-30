import React from 'react';
import './Banners.css';

function Banner() {
  return (
    <div className="diwali-banner-container">
      {/* The image is set as a background in CSS for better control over aspect ratio and responsiveness */}
      <div 
        className="diwali-banner-image" 
        role="img" 
        aria-label="Big Bang Diwali Sale Is Live with family celebrating and SBI Card offer"
      >
        {/* Content can be added here if it's dynamic, but for a static image, CSS background is good */}
      </div>
    </div>
  );
}

export default Banner;