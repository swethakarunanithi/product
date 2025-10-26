import React from "react";

export default function SearchBar({ value, onChange, onSubmit }) {
  return (
    <form className="search-container" onSubmit={onSubmit}>
      <input
        type="text"
        placeholder="Search products..."
        value={value}
        onChange={onChange}
      />
      <button type="submit">Submit</button>
    </form>
  );
}
