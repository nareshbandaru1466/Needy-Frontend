import React, { useState } from 'react';

const Carousel = ({ images }) => {
  const [current, setCurrent] = useState(0);

  const prevSlide = () => {
    setCurrent((prev) => (prev - 1 + images.length) % images.length);
  };

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % images.length);
  };

  return (
    <div className="carousel-container">
      <button className="prev" onClick={prevSlide}>&#10094;</button>
      <img src={images[current]} alt={`Slide ${current + 1}`} className="carousel-image" />
      <button className="next" onClick={nextSlide}>&#10095;</button>
    </div>
  );
};

export default Carousel;
