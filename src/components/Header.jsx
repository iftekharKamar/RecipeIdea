import React from "react";
import SearchBar from "./SearchBar";

function Header({ ingredient, setIngredient, onSearch }) {
  return (
    <header className="w-full bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between py-4">
        <h1 className="text-2xl font-extrabold text-gray-800">Recipe Ideas</h1>
        <SearchBar
          ingredient={ingredient}
          setIngredient={setIngredient}
          onSearch={onSearch}
          className=""
        />
      </div>
    </header>
  );
}

export default Header;
