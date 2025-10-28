import React from "react";

function RecipeCard({ meal }) {
  return (
    <div className="bg-white rounded-lg shadow hover:shadow-lg transition overflow-hidden">
      <img
        src={meal.strMealThumb}
        alt={meal.strMeal}
        className="w-full h-36 object-cover"
      />
      <div className="p-2">
        <h3 className="font-semibold text-sm mb-1 text-gray-800 line-clamp-2">
          {meal.strMeal}
        </h3>
        <a
          href={meal.strSource || `https://www.themealdb.com/meal/${meal.idMeal}`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-500 hover:underline text-xs"
        >
          View Recipe →
        </a>
      </div>
    </div>
  );
}

export default RecipeCard;
