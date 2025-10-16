import React, { useState } from "react";
import "./App.css";

function App() {
  const [selectedProduct, setSelectedProduct] = useState(null);

  const products = [
    {
      id: 1,
      name: "Smart Watch",
      price: "₹2,999",
      shortDesc: "Tracks steps and heart rate",
      fullDesc: "This smartwatch helps you stay fit by tracking your steps, sleep, and heart rate.",
      image: "https://via.placeholder.com/150"
    },
    {
      id: 2,
      name: "Wireless Earbuds",
      price: "₹1,499",
      shortDesc: "Good sound quality",
      fullDesc: "Enjoy your music wirelessly with clear sound and long battery life.",
      image: "https://via.placeholder.com/150"
    },
    {
      id: 3,
      name: "Bluetooth Speaker",
      price: "₹1,999",
      shortDesc: "Portable and loud",
      fullDesc: "A small yet powerful speaker with deep bass and waterproof design.",
      image: "https://via.placeholder.com/150"
    }
  ];

  return (
    <div className="App">
      <h2>KL University Online Store</h2>
      <div className="product-list">
        {products.map((p) => (
          <div key={p.id} className="product-card" onClick={() => setSelectedProduct(p)}>
            <h3>{p.name}</h3>
            <p>{p.price}</p>
            <small>{p.shortDesc}</small>
          </div>
        ))}
      </div>

      {selectedProduct && (
        <div className="popup-overlay">
          <div className="popup">
            <img src={selectedProduct.image} alt={selectedProduct.name} />
            <h3>{selectedProduct.name}</h3>
            <p>{selectedProduct.price}</p>
            <p>{selectedProduct.fullDesc}</p>
            <button onClick={() => setSelectedProduct(null)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
