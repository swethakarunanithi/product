import React, { useState } from "react";
import { Link } from "react-router-dom";
import { allItems, storeProducts } from "../data/Products";

function Home() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredItems, setFilteredItems] = useState(allItems);

  const handleSearch = (e) => {
    e.preventDefault();
    const term = searchTerm.trim().toLowerCase();

    const filtered = allItems
      .map((store) => {
        const products = storeProducts[store.id] || [];

        
        const matchingProducts = term
          ? products.filter((p) => p.name.toLowerCase().includes(term))
          : products;

        return { ...store, matchingProducts };
      })
      .filter((store) => store.matchingProducts.length > 0 || term === "");

    setFilteredItems(filtered);
  };

  return (
    <div className="home-container">
      <header className="header">
        <h1>EasyPick</h1>
      </header>

    
      <form className="search-container" onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Search products..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <button type="submit">Search</button>
      </form>

    
      <div className="store-list">
        {filteredItems.length > 0 ? (
          filteredItems.map((store) => (
            <Link
              to={`/details/${store.id}`}
              key={store.id}
              className="store-card"
            >
              <div className="store-content">
                <h2>{store.name}</h2>
                <div className="store-products">
                  {(store.matchingProducts || []).slice(0, 3).map((product, index) => (
                    <span key={index} className="store-product-name">
                      {product.name}
                      {index < 2 ? "," : ""}
                    </span>
                  ))}
                </div>
              </div>
            </Link>
          ))
        ) : (
          <p className="no-items">No stores found.</p>
        )}
      </div>
    </div>
  );
}

export default Home;
