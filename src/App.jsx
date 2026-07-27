import { useState } from "react";
import "./App.css";

import Navbar from "./components/Navbar";
import SearchBar from "./components/SearchBar";
import RecipeCard from "./components/RecipeCard";

function App() {
  const [search, setSearch] = useState("");
  const [recipes, setRecipes] = useState([]);

  async function searchRecipe() {
    if (search.trim() === "") return;

    const response = await fetch(
      `https://www.themealdb.com/api/json/v1/1/search.php?s=${search}`
    );

    const data = await response.json();

    setRecipes(data.meals || []);
  }

  return (
    <div>
      <Navbar />

      <SearchBar
        search={search}
        setSearch={setSearch}
        searchRecipe={searchRecipe}
      />

      <div className="recipe-container">
        {recipes.length > 0 ? (
          recipes.map((meal) => (
            <RecipeCard
              key={meal.idMeal}
              meal={meal}
            />
          ))
        ) : (
          <h2>Search for a recipe 🍲</h2>
        )}
      </div>
    </div>
  );
}

export default App;