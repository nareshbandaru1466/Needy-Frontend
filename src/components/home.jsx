import React from "react";
import "./Home.css";
import Navbar from "./Navbar";
import Footer from "./Footer";
import Banner from "./banners";
import { Link } from 'react-router-dom';
import Carousel from "./carousel";
import Box from "./Box";



const categories = [
  
  { name: 'Fashion', image: "/images/fashion2.jpg" },

  { name: 'Electronics', image: "/images/iphone.jpg" ,path: "/Product"},
  { name: 'Furniture', image: "/images/Furniture2.jpg" },
  { name: 'Grocery', image: "/images/Grocery.jpg" },
  { name: 'Jewellery', image: "/images/Jewellery2.jpg" },
];

function Home() {
  return (
    <>
      <Navbar />
      

      
    <div className="home-page">
      <section className="home-banner">
        <img src="https://via.placeholder.com/900x200?text=Diwali%20Sale%20Banner" alt="Banner" />
        <div className="home-banner-text">
          <h1>Big Bang Diwali Sale</h1>
          <p>Welcome! Festival offers are live.</p>
        </div>
      </section>
    
 
      <h2 className="home-category-title">Shop by Category</h2>
       <div className="home-categories">
          {categories.map(cat => (
            <Link 
              key={cat.name} 
              to={cat.path} 
              className="home-category-card-link"
            >
              <div className="home-category-card">
                <img src={cat.image} alt={cat.name} />
                <span>{cat.name}</span>
              </div>
            </Link>
          ))}
        </div>
        </div>
      <Box/>
    <Footer />
    </>
  );
}

export default Home;

