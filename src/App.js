import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [categories, setCategories] = useState([]);
  const [meals, setMeals] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [loadingCategories, setLoadingCategories] = useState(true);
  const [loadingMeals, setLoadingMeals] = useState(false);
  const [error, setError] = useState(null);

  
  useEffect(() => {
    setLoadingCategories(true);
    fetch("https://www.themealdb.com/api/json/v1/1/categories.php")
      .then(res => {
        if (!res.ok) throw new Error("Failed to fetch categories");
        return res.json();
      })
      .then(data => {
        setCategories(data.categories);
        setLoadingCategories(false);
      })
      .catch(err => {
        console.error(err);
        setError("Error loading categories");
        setLoadingCategories(false);
      });
  }, []);

  
  const fetchMeals = (category) => {
    setSelectedCategory(category);
    setLoadingMeals(true);
    fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`)
      .then(res => {
        if (!res.ok) throw new Error("Failed to fetch meals");
        return res.json();
      })
      .then(data => {
        setMeals(data.meals);
        setLoadingMeals(false);
      })
      .catch(err => {
        console.error(err);
        setError("Error loading meals");
        setLoadingMeals(false);
      });
  };

  return (
    <div className="container">
      <h1>🍽️ Meal Categories</h1>

      {error && <p style={{ color: "red" }}>{error}</p>}

      
      {loadingCategories ? (
        <p>Loading categories...</p>
      ) : (
        <div className="categories">
          {categories.map(cat => (
            <button
              key={cat.idCategory}
              onClick={() => fetchMeals(cat.strCategory)}
            >
              {cat.strCategory}
            </button>
          ))}
        </div>
      )}

      
      {selectedCategory && (
        <>
          <h2>{selectedCategory} Meals</h2>
          {loadingMeals ? (
            <p>Loading meals...</p>
          ) : (
            <div className="meals">
              {meals.map(meal => (
                <div key={meal.idMeal} className="meal">
                  <img src={meal.strMealThumb} alt={meal.strMeal} />
                  <p>{meal.strMeal}</p>
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default App;
