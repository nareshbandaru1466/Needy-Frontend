import React from 'react';
import { useNavigate } from 'react-router-dom';
import kidsWear from '../assets/product.jpg'; // Ensure the image path is correct!
import './Box.css';
import hoodieImg from '../assets/hoodie.png';

const Box = () => {
  const navigate = useNavigate();

  const handleShopNow = () => {
    // Change path as needed for your hoodie product page
    navigate('/Subcat');
  };

const handleShopNows = () => {
  navigate('/Subcat'); // 👈 navigate to your desired route
};
  return (
    <div className="wholebox">
      <div className="urban-hoodie-container">
        <div className="hoodie-content">
          <div className="brand-tag">URBAN</div>
          <h1 className="product-title">PLANE BLACK HOODIE</h1>
          <button className="shop-now-btn" onClick={handleShopNow}>
            SHOP NOW
          </button>
          <div className="price">$45.00</div>
        </div>
        <div className="hoodie-image">
          <div className="image-placeholder">
            {/* Replace with actual hoodie image if available */}
            <div className="image-placeholder">
  <img src={hoodieImg} alt="Hoodie" style={{width: "100%", height: "100%", objectFit: "cover", borderRadius: "18px"}} />
</div>

          </div>
        </div>
      </div>
      <div className="promo-card">
        <img src={kidsWear} alt="Kids Wear Promo" className="promo-image" />
        <div className="promo-overlay">
          <div className="promo-text">
            <p className="kids-wear">Kids Wear</p>
            <p className="discount">50-70% OFF</p>
           <button className="shop-now-btn" onClick={handleShopNows}>
  SHOP NOW
</button>
          </div>
        </div>
      </div>
      <div className="promo-card">
        <img src={kidsWear} alt="Kids Wear Promo" className="promo-image" />
        <div className="promo-overlay">
          <div className="promo-text">
            <p className="kids-wear">Kids Wear</p>
            <p className="discount">50-70% OFF</p>
           <button className="shop-now-btn" onClick={handleShopNows}>
  SHOP NOW
</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Box;
