import React from "react";
// import "./Footer.css";

function Footer() {
  return (
     <>
     <style>
        {`
          .footer {
            background-color: #222;
            color: #fff;
            text-align: center;
            padding: 20px;
            font-size: 14px;
            margin-top: 40px;
          }
        `}  
     </style>
    <footer className="footer">
      <p>📍 Needy Store, Hyderabad, India</p>
      <p>📧 support@needy.com | 📞 +91 98765 43210</p>
      <p>© 2025 Needy. All Rights Reserved.</p>
    </footer>
    </>
  );
}

export default Footer;
