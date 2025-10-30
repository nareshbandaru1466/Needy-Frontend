import React from 'react';
import { useLocation } from 'react-router-dom';
import productImage from "../assets/product.jpg";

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

function useQuery() {
  return new URLSearchParams(useLocation().search);
}

function SearchResults() {
  const query = useQuery().get('query') || '';

  const filteredProducts = products.filter(product =>
    product.title.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div>
      <h2>Search results for "{query}"</h2>
      {filteredProducts.length > 0 ? (
        filteredProducts.map(product => <ProductCard key={product.id} product={product} />)
      ) : (
        <p>No products found matching "{query}"</p>
      )}
    </div>
  );
}

export default SearchResults;
