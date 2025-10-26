import React from "react";
import { Link } from "react-router-dom";

export default function ProductCard({ item }) {
  return (
    <Link to={`/details/${item.id}`} className="card-link">
      <div className="card">
        <h3>{item.name}</h3>
        <p>Price: {item.price}</p>
      </div>
    </Link>
  );
}
