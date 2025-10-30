import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Product from "./components/Product";
import Cart from "./components/Cart";
import Buy from "./components/Buy";
import Home from "./components/home";
import Fashion from "./components/Fashion";
import Login from "./components/Login";
import "./App.css";
import Signup from "./components/Signup";
import Subcat from "./components/Subcat";


function App() {
  return (
    <Router>
      <Routes>

        <Route path="/" element={<Home />} />
        <Route path="/Subcat" element={<Subcat/>}/>
        <Route path="/Product" element={<Product />} />
        
        <Route path="/Fashion" element={<Fashion/>} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/Buy" element={<Buy />} />
        <Route path="/Login" element={<Login />} /> 
        <Route path="/Signup" element={<Signup />} /> 
        <Route path="/subcat" element={<Subcat/>}/>
         
        
        
        
      </Routes>
    </Router>
  );
}

export default App;
