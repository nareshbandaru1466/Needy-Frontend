import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Buy.css";

function Buy() {
  const [cartItems, setCartItems] = useState([]);
  const [totalPrice, setTotalPrice] = useState(0);
  const navigate = useNavigate();

  const loadRazorpayScript = () =>
    new Promise((resolve) => {
      if (window.Razorpay) {
        resolve(true);
        return;
      }
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });

  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem("cartItems")) || [];
    setCartItems(savedCart);

    const total = savedCart.reduce(
      (total, item) => total + item.salePrice * item.quantity,
      0
    );
    setTotalPrice(total);
  }, []);

  const handlePayment = async () => {
    const res = await loadRazorpayScript();

    if (!res) {
      alert("Razorpay SDK failed to load. Are you online?");
      return;
    }

    const backendOrderUrl = "https://your-backend.com/api/create-order";

    const orderData = {
      amount: totalPrice * 100, // paise
      currency: "INR",
      receipt: "receipt_order_1", // customize
      notes: {
        cartItems: JSON.stringify(cartItems),
      },
    };

    const response = await fetch(backendOrderUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(orderData),
    });

    const order = await response.json();

    if (!order || !order.id) {
      alert("Server error. Unable to create order.");
      return;
    }

    const options = {
      key: "YOUR_RAZORPAY_KEY_ID", // Replace with your key
      currency: order.currency,
      amount: order.amount,
      order_id: order.id,
      name: "Your Store Name",
      description: "Purchase Description",
      prefill: {
        name: "Customer Name",
        email: "customer@example.com",
        contact: "9999999999",
      },
      handler: function (response) {
        alert("Payment successful: " + response.razorpay_payment_id);
        // Clear cart or redirect as needed
        localStorage.removeItem("cartItems");
        navigate("/success");
      },
      theme: {
        color: "#F37254",
      },
    };

    const paymentObject = new window.Razorpay(options);
    paymentObject.open();
  };

  return (
    <div className="buy-container">
      <h2>Order Summary</h2>
      <ul>
        {cartItems.map((item) => (
          <li key={item.id}>
            {item.title} × {item.quantity} = ₹{item.salePrice * item.quantity}
          </li>
        ))}
      </ul>
      <h3>Total: ₹{totalPrice}</h3>
      <button className="pay-now-btn" onClick={handlePayment}>
        Pay Now
      </button>
    </div>
  );
}

export default Buy;
