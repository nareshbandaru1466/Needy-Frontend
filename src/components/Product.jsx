import React from 'react';
import { useNavigate, useLocation } from "react-router-dom";
import productImage from "../assets/product.jpg";
import "./Product.css";
import Navbar2 from './Navbar2';
import Footer from './Footer';

// Function to calculate discount
function getDiscountPercentage(originalPrice, salePrice) {
  if (!originalPrice || originalPrice <= salePrice) return '';
  const discount = ((originalPrice - salePrice) / originalPrice) * 100;
  return Math.round(discount) + '% OFF';
}

function ProductCard({ product }) {
  const discountBadge = getDiscountPercentage(product.originalPrice, product.salePrice);
  const navigate = useNavigate();

  const handleAddToCart = () => {
    const existingCart = JSON.parse(localStorage.getItem("cartItems")) || [];
    const existingItem = existingCart.find(item => item.id === product.id);
    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      existingCart.push({ ...product, quantity: 1 });
    }
    localStorage.setItem("cartItems", JSON.stringify(existingCart));
    navigate("/cart");
  };

  const handleBuyNow = () => {
    localStorage.setItem("buyNowItem", JSON.stringify(product));
    navigate("/Buy");
  };

  return (
    <div className="product-card">
      <div className="product-image-container">
        <img src={product.image} alt={product.title} className="product-image" />
        {discountBadge && <span className="discount-badge">{discountBadge}</span>}
      </div>
      <h1 className="product-titles">{product.title}</h1>
      <p className="product-description">{product.description}</p>
      <div className="price-container">
        <span className="price">₹{product.salePrice}</span>
        <span className="old-price">₹{product.originalPrice}</span>
      </div>
      <div className="twobox">
        <button className="add-to-cart-btn" onClick={handleAddToCart}>Add to Cart</button>
        <button className="add-to-cart-btn" onClick={handleBuyNow}>Buy Now</button>
      </div>
    </div>
  );
}

function Product() {
  const location = useLocation();
  const categoryData = location.state?.categoryData;
  const showAll = location.state?.showAll;

  // Sample products data - you can filter based on category
  const allProducts = [
  { id: 1, title: "Apple iPhone 17", category: "Smartphones", 
    originalPrice: 95000, salePrice: 85000, image: '/images/Apple iPhone 17.png', 
    description: "Latest iPhone with A18 Bionic chip, ProMotion display, and advanced camera system" },
  { id: 2, title: "Samsung Galaxy S25 Ultra", category: "Smartphones", originalPrice: 110000, salePrice: 95000, image: '/images/Samsung Galaxy S25 Ultra.png', description: "Flagship with Snapdragon 8 Gen 3, 200MP camera, and 120Hz AMOLED" },
  { id: 3, title: "Google Pixel 8 Pro", category: "Smartphones", originalPrice: 85000, salePrice: 75000, image: '/images/Google Pixel 8 Pro.png', description: "Google’s 2025 flagship with Tensor G3 chip and best-in-class computational photography" },
  { id: 4, title: "OnePlus 13", category: "Smartphones", originalPrice: 68000, salePrice: 60000, image: '/images/OnePlus 13.png', description: "Powerful hardware with Snapdragon 8 Gen 3 and improved fast charging" },
  { id: 5, title: "Xiaomi 15 Pro", category: "Smartphones", originalPrice: 75000, salePrice: 67000, image: '/images/Xiaomi 15 Pro.jpg', description: "Leica co-engineered cameras, AMOLED 120Hz display, flagship Snapdragon chipset" },
  ];

  // Filter products based on category or show all
  const filteredProducts = categoryData 
    ? allProducts.filter(product => product.category === categoryData.name)
    : showAll 
    ? allProducts 
    : allProducts; // Default show all if no filter

  return (
    <>
      <Navbar2 />
      
      {/* Category Header */}
      {categoryData && (
        <div className="category-header">
          <h1>{categoryData.name} - Products</h1>
          <p>{categoryData.description}</p>
          <span className="starting-price">{categoryData.price}</span>
        </div>
      )}
      
      {showAll && (
        <div className="category-header">
          <h1>All Products - Up to 80% Off</h1>
          <p>Explore all our amazing deals and offers</p>
        </div>
      )}

      <div className="box">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
      
      {filteredProducts.length === 0 && (
        <div className="no-products">
          <h3>No products found for this category</h3>
          <p>Please check back later for new arrivals.</p>
        </div>
      )}
      
      <Footer />
    </>
  );
}

export default Product;


{/*import React from 'react';
import { useNavigate } from "react-router-dom";
import productImage from "../assets/product.jpg";
import "./Product.css";
import Navbar2 from './Navbar2';
import Footer from './Footer';


// Function to calculate discount
function getDiscountPercentage(originalPrice, salePrice) {
  if (!originalPrice || originalPrice <= salePrice) return '';
  const discount = ((originalPrice - salePrice) / originalPrice) * 100;
  return Math.round(discount) + '% OFF';
}

function ProductCard({ product }) {
  const discountBadge = getDiscountPercentage(product.originalPrice, product.salePrice);
  const navigate = useNavigate();

  const handleAddToCart = () => {
    // Get existing cart items
    const existingCart = JSON.parse(localStorage.getItem("cartItems")) || [];
    
    // Check if already added
    const existingItem = existingCart.find(item => item.id === product.id);
    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      existingCart.push({ ...product, quantity: 1 });
    }

    // Save updated cart
    localStorage.setItem("cartItems", JSON.stringify(existingCart));

    // Navigate to cart page
    navigate("/cart");
  };

  const handleBuyNow = () => {
    
localStorage.setItem("buyNowItem", JSON.stringify(product));
    navigate("/Buy");
  };

  return (
    <>
    
    
    <div className="product-card">
      
        
      <div className="product-image-container">
        <img src={product.image} alt={product.title} className="product-image" />
        {discountBadge && <span className="discount-badge">{discountBadge}</span>}
      </div>
      <h3 className="product-title">{product.title}</h3>
      <p className="product-description">{product.description}</p>
      <div className="price-container">
        <span className="price">₹{product.salePrice}</span>
        <span className="old-price">₹{product.originalPrice}</span>
      </div>
      <div className="twobox">
        <button className="add-to-cart-btn" onClick={handleAddToCart}>Add to Cart</button>
        <button className="add-to-cart-btn" onClick={handleBuyNow}>Buy Now</button>
      </div>
    </div>
    </>
  );
}

function Product() {
  const products = [
    { id: 1, title: "Realme Buds Air7", originalPrice: 4999, salePrice: 4000, image: productImage, description: "Designed for an immersive audio experience" },
    { id: 2, title: "Samsung Galaxy Watch 6", originalPrice: 15999, salePrice: 10000, image: productImage, description: "Smartwatch with fitness tracking and AMOLED display" },
    { id: 3, title: "Sony WH-1000XM5", originalPrice: 29999, salePrice: 20000, image: productImage, description: "Industry-leading noise cancellation headphones" },
    { id: 4, title: "Apple iPhone 15", originalPrice: 79999, salePrice: 70000, image: productImage, description: "Powerful A16 Bionic chip with advanced dual-camera system" },
    { id: 5, title: "Dell Inspiron Laptop", originalPrice: 55999, salePrice: 25000, image: productImage, description: "Lightweight laptop with Intel i5 and 16GB RAM" },
    { id: 6, title: "Mi Power Bank 20000mAh", originalPrice: 2499, salePrice: 1500, image: productImage, description: "High-capacity fast-charging power bank" },
    { id: 7, title: "Canon EOS 1500D DSLR", originalPrice: 35999, salePrice: 34000, image: productImage, description: "DSLR camera with 24.1MP sensor and Wi-Fi support" },
    { id: 8, title: "Boat Airdopes 441", originalPrice: 3999, salePrice: 2500, image: productImage, description: "Wireless earbuds with long battery life" },
    { id: 9, title: "Nike Air Zoom Pegasus", originalPrice: 9999, salePrice: 4500, image: productImage, description: "Running shoes designed for comfort and performance" },
    { id: 10, title: "LG 55-inch 4K Smart TV", originalPrice: 64999, salePrice: 50000, image: productImage, description: "Ultra HD Smart TV with Dolby Vision and WebOS" },
  ];

  return (
    <>
    <Navbar2/>

    <div className="box">
      {products.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
    <Footer/>
    </>
  );
}

export default Product;*/}
