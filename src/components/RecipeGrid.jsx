import React from "react";
import RecipeCard from "./RecipeCard";

function RecipeGrid({ recipes }) {
  if (!recipes.length) {
    return (
      <p className="text-gray-600 mt-6 col-span-full text-center">
        No recipes found. Try different ingredients!
      </p>
    );
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 w-full max-w-7xl mx-auto mt-6 px-4">
      {recipes.map((meal) => (
        <RecipeCard key={meal.idMeal} meal={meal} />
      ))}
    </div>
  );
}

export default RecipeGrid;
