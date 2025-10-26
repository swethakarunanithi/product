import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { storeProducts, allItems } from "../data/Products";
import "./Details.css";

function Details() {
  const { id } = useParams();
  const navigate = useNavigate();

  const store = allItems.find((item) => item.id === parseInt(id));
  const products = storeProducts[id] || [];

  return (
    <div className="details-page">
      <header className="details-header">
        <h1>{store ? store.name : "Store Details"}</h1>
        <button className="back-btn" onClick={() => navigate("/")}>
          ← Back
        </button>
      </header>

      <div className="products-container">
        {products.length > 0 ? (
          products.map((product, index) => (
            <div key={index} className="product-card">
              {product.img && (
                <img
                  src={product.img}
                  alt={product.name}
                  className="product-img"
                />
              )}
              <h2>{product.name}</h2>
              <p className="description">{product.description}</p>
              <p className="price">{product.price}</p>
              <button className="buy-btn">Buy Now</button>
            </div>
          ))
        ) : (
          <p>No products available.</p>
        )}
      </div>
    </div>
  );
}

export default Details;