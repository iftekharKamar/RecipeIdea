import React, { useState } from "react";
import Header from "./components/Header.jsx";
import RecipeGrid from "./components/RecipeGrid.jsx";
import SearchBar from "./components/SearchBar.jsx";

function App() {
  const [ingredient, setIngredient] = useState("");
  const [recipes, setRecipes] = useState([]);
  const [error, setError] = useState("");
  const [searchStarted, setSearchStarted] = useState(false);
  const [loading, setLoading] = useState(false);

  const fetchByIngredients = async () => {
    if (!ingredient.trim()) {
      setError(" Please enter at least one ingredient!");
      setRecipes([]);
      return;
    }

    setError("");
    setLoading(true);
    setSearchStarted(true);

    const ingredients = ingredient.split(",").map((i) => i.trim());
    let allResults = [];

    try {
      for (let ing of ingredients) {
        const res = await fetch(
          `https://www.themealdb.com/api/json/v1/1/filter.php?i=${ing}`
        );
        const data = await res.json();
        if (data.meals) {
          allResults.push(data.meals.map((meal) => meal.idMeal));
        }
      }

      if (allResults.length === 0) {
        setError("No recipes found for these ingredients.");
        setRecipes([]);
        setLoading(false);
        return;
      }

      const intersection = allResults.reduce((a, b) => a.filter((id) => b.includes(id)));

      const meals = [];
      for (let id of intersection) {
        const res = await fetch(
          `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`
        );
        const data = await res.json();
        if (data.meals) meals.push(data.meals[0]);
      }

      setRecipes(meals);
    } catch (err) {
      setError("Something went wrong. Please try again.");
      setRecipes([]);
    } finally {
      setLoading(false);
    }
  };

  if (!searchStarted) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 text-center px-4">
        <h1 className="text-4xl font-extrabold text-gray-800 mb-6">
          Recipe Ideas
        </h1>
        <SearchBar ingredient={ingredient} setIngredient={setIngredient} onSearch={fetchByIngredients} />
        {error && <p className="text-red-500 mt-3">{error}</p>}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header ingredient={ingredient} setIngredient={setIngredient} onSearch={fetchByIngredients} />
      {loading ? (
  <div className="mt-12 text-blue-500 font-medium text-lg flex flex-col items-center">
    Loading recipes...
  </div>
) : (
  <>
    {error && (
      <div className="p-4 mb-4 text-red-800 bg-red-50 rounded-lg mt-4">
        {error}
      </div>
    )}
    <RecipeGrid recipes={recipes} />
  </>
)}

    </div>
  );
}

export default App;
