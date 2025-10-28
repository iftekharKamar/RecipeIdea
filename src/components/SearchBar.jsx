import React from "react";

function SearchBar({ ingredient, setIngredient, onSearch, className }) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <input
        type="text"
        value={ingredient}
        onChange={(e) => setIngredient(e.target.value)}
        placeholder="Enter ingredients..."
        className="border border-gray-300 rounded px-4 py-2 w-72 focus:outline-none focus:ring-2 focus:ring-blue-400"
      />
      <button
        onClick={onSearch}
        className="bg-blue-500 hover:bg-blue-600 text-white px-5 py-2 rounded font-medium"
      >
        Search
      </button>
    </div>
  );
}

export default SearchBar;
