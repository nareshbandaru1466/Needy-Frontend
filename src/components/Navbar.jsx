import React from "react";
import "./Navbar.css";
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faShoppingCart ,faSearch } from '@fortawesome/free-solid-svg-icons';


function Navbar() {
  
  return (
    <>
      <nav className="navbar">
        <div className="container">
          {/* Left Section: Brand and Delivery Location */}
          <div className="nav-left">
            <div className="brand">
            
              <img src="/images/logo.png" alt="Needy Logo" className="logo" />
              {/* You might want to remove the <h1>Needy</h1> if the logo is enough  <h2>Needy</h2>*/}
            </div>
            
          </div>

          {/* Center Section: Search Bar (Amazon Style) */}
          <div className="nav-center">
            <form className="search-bar">
              
              <input type="text" placeholder="Search" className="search-input" />
              <button type="submit" className="search-button">
                 <FontAwesomeIcon icon={faSearch} />
              </button>
            </form>
          </div>

          {/* Right Section: Login/Sign Up Buttons and Cart */}
          <div className="nav-right">
            {/* The Login and Sign Up buttons */}
            <div className="buttons">
              <Link to="/login" className="btn">
                Login
              </Link>
              <Link to="/signup" className="btn primary">Signup</Link>
            </div>
            
            {/* The Cart Icon */}


           {/* <div className="cart">
              <span className="cart-icon">
                <FontAwesomeIcon icon={faShoppingCart} />
              </span>
              <span className="cart-text">Cart</span>
            </div>*/}


    <Link to="/cart" className="cart">
      <span className="cart-icon">
        <FontAwesomeIcon icon={faShoppingCart} />
      </span>
      <span className="cart-text">Cart</span>
    </Link>



          </div>
        </div>
      </nav>

      <div className="categories">
      
        <Link to="">Fashion</Link>

        <Link to="/Subcat">Electronics</Link>

        
        <Link to="/subcat">Furniture</Link>


        
        <a href="#">Grocery</a>
        <a href="#">Jewellery</a>
      </div>
    </>
  );
}

export default Navbar;