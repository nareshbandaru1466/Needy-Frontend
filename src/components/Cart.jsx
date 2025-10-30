import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Cart.css";

function Cart() {
  const [cartItems, setCartItems] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem("cartItems")) || [];
    setCartItems(savedCart);
  }, []);

  const handleQuantityChange = (id, newQuantity) => {
    if (newQuantity < 1) return;
    const updatedCart = cartItems.map((item) =>
      item.id === id ? { ...item, quantity: newQuantity } : item
    );
    setCartItems(updatedCart);
    localStorage.setItem("cartItems", JSON.stringify(updatedCart));
  };

  const handleRemove = (id) => {
    const updatedCart = cartItems.filter((item) => item.id !== id);
    setCartItems(updatedCart);
    localStorage.setItem("cartItems", JSON.stringify(updatedCart));
  };

  const handleProceedToBuy = () => {
    navigate("/buy"); // route to buy page
  };

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.salePrice * item.quantity,
    0
  );

  return (
    <div className="cart-container">
      <h2>Your Cart</h2>
      {cartItems.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          <div className="cart-items">
            {cartItems.map((item) => (
              <div key={item.id} className="cart-item">
                <div className="item-image">
                  <img src={item.image} alt={item.title} />
                </div>
                <div className="item-details">
                  <h3>{item.title}</h3>
                  <div className="quantity-control">
                    <label htmlFor={`qty-${item.id}`}>Qty: </label>
                    <input
                      type="number"
                      id={`qty-${item.id}`}
                      min="1"
                      value={item.quantity}
                      onChange={(e) =>
                        handleQuantityChange(item.id, Number(e.target.value))
                      }
                    />
                  </div>
                  <p>
                    ₹{item.salePrice} × {item.quantity}
                  </p>
                </div>
                <div className="item-actions">
                  <span>₹{item.salePrice * item.quantity}</span>
                  <button
                    className="remove-btn"
                    onClick={() => handleRemove(item.id)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
          <hr />
          <div className="cart-total">
            <h3>Total: ₹{totalPrice}</h3>
          </div>
          <div className="cart-buttons">
            <button className="buy-now" onClick={handleProceedToBuy}>
              Proceed to Buy
            </button>
            <button className="back" onClick={() => navigate("/")}>
              Back to Products
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default Cart;
