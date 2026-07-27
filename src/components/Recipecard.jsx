import "./Recipecard.css";

function RecipeCard({ meal }) {
  return (
    <div className="card">
      <img src={meal.strMealThumb} alt={meal.strMeal} />
      <h2>{meal.strMeal}</h2>
      <p><strong>Category:</strong> {meal.strCategory}</p>
      <p><strong>Cuisine:</strong> {meal.strArea}</p>
      <h3>Ingredients</h3>
      <ul>
        {Array.from({ length: 20 }, (_, i) => {
          const ingredient = meal[`strIngredient${i + 1}`];
          const measure = meal[`strMeasure${i + 1}`];

          if (ingredient && ingredient.trim() !== "") {
            return (
              <li key={i}>
                {ingredient} - {measure}
              </li>
            );
          }
          return null;
        })}
      </ul>

      <h3>Instructions</h3>

      <p>{meal.strInstructions}</p>
    </div>
  );
}

export default RecipeCard;