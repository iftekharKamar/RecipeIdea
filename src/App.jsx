
// import React, { useState } from "react";

// function App() {
//   const [ingredient, setIngredient] = useState("");
//   const [recipes, setRecipes] = useState([]);
//   const [error, setError] = useState("");
//   const [searchStarted, setSearchStarted] = useState(false);
//   const [loading, setLoading] = useState(false);

//   // Fetch by ingredients
//   async function fetchByIngredients() {
//     if (!ingredient.trim()) {
//       setError(" Please enter at least one ingredient!");
//       setRecipes([]);
//       return;
//     }

//     setError("");
//     setLoading(true); // Start loading
//     setSearchStarted(true); // Mark that search has started

//     const ingredients = ingredient.split(",").map((i) => i.trim());
//     let allResults = [];

//     try {
//       for (let ing of ingredients) {
//         const res = await fetch(
//           `https://www.themealdb.com/api/json/v1/1/filter.php?i=${ing}`
//         );
//         const data = await res.json();
//         if (data.meals) {
//           allResults.push(data.meals.map((meal) => meal.idMeal));
//         }
//       }

//       if (allResults.length === 0) {
//         setError("No recipes found for these ingredients.");
//         setRecipes([]);
//         setLoading(false);
//         return;
//       }

//       const intersection = allResults.reduce((a, b) =>
//         a.filter((id) => b.includes(id))
//       );

//       const meals = [];
//       for (let id of intersection) {
//         const res = await fetch(
//           `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`
//         );
//         const data = await res.json();
//         if (data.meals) meals.push(data.meals[0]);
//       }

//       setRecipes(meals);
//     } catch (err) {
//       setError("Something went wrong. Please try again.");
//       setRecipes([]);
//     } finally {
//       setLoading(false); // Stop loading
//     }
//   }

//   // --- Landing page before search ---
//   if (!searchStarted) {
//     return (
//       <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 text-center px-4">
//         <h1 className="text-4xl font-extrabold text-gray-800 mb-6">
//           Recipe Ideas
//         </h1>

//         <div className="flex items-center gap-2 justify-center">
//           <input
//             type="text"
//             value={ingredient}
//             onChange={(e) => setIngredient(e.target.value)}
//             placeholder="Enter ingredients (e.g., chicken, tomato)"
//             className="border border-gray-300 rounded px-4 py-2 w-72 focus:outline-none focus:ring-2 focus:ring-blue-400"
//           />
//           <button
//             onClick={fetchByIngredients}
//             className="bg-blue-500 hover:bg-blue-600 text-white px-5 py-2 rounded font-medium"
//           >
//             Search
//           </button>
//         </div>

//         {error && <p className="text-red-500 mt-3">{error}</p>}
//       </div>
//     );
//   }

//   // --- After search — header + results grid ---
//   return (
//     <div className="min-h-screen bg-gray-50 flex flex-col items-center">
//       {/* Sticky Header */}
//       <header className="w-full bg-white shadow-md sticky top-0 z-50">
//         <div className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
//           <h1 className="text-2xl font-extrabold text-gray-800">
//             Recipe Ideas
//           </h1>

//           <div className="flex items-center gap-2">
//             <input
//               type="text"
//               value={ingredient}
//               onChange={(e) => setIngredient(e.target.value)}
//               placeholder="Enter ingredients..."
//               className="border border-gray-300 rounded px-3 py-2 w-60 focus:outline-none focus:ring-2 focus:ring-blue-400"
//             />
//             <button
//               onClick={fetchByIngredients}
//               className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded font-medium"
//             >
//               Search
//             </button>
//           </div>
//         </div>
//       </header>

//       {/* Loading */}
//       {loading && (
//         <p className="mt-6 text-blue-500 font-medium">Loading recipes...</p>
//       )}

//       {/* Tailwind Alert */}
//       {error && !loading && (
//         <div
//           className="p-4 mb-4 text-sm text-red-800 rounded-lg bg-red-50 dark:bg-gray-800 dark:text-red-400 mt-4"
//           role="alert"
//         > {error} 
//         </div>
//       )}

//       {/* Recipes Grid */}
//       <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 w-full max-w-6xl mx-auto mt-6 px-4">
//         {recipes.length > 0 &&
//           recipes.map((meal) => (
//             <div
//               key={meal.idMeal}
//               className="bg-white rounded-lg shadow hover:shadow-lg transition overflow-hidden"
//             >
//               <img
//                 src={meal.strMealThumb}
//                 alt={meal.strMeal}
//                 className="w-full h-36 object-cover"
//               />
//               <div className="p-2">
//                 <h3 className="font-semibold text-sm mb-1 text-gray-800 line-clamp-2">
//                   {meal.strMeal}
//                 </h3>
//                 <a
//                   href={
//                     meal.strSource ||
//                     `https://www.themealdb.com/meal/${meal.idMeal}`
//                   }
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   className="text-blue-500 hover:underline text-xs"
//                 >
//                   View Recipe →
//                 </a>
//               </div>
//             </div>
//           ))}
//       </div>
//     </div>
//   );
// }

// export default App;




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
