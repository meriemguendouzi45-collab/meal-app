"use client";

import { useState } from "react";
import "../styles/meal.css";

type MealType = {
  idCategory: string;
  strCategory: string;
  strCategoryThumb: string;
  strCategoryDescription: string;
};

export default function Meal({ meals }: { meals: MealType[] }) {
  const [categoryMeals, setCategoryMeals] = useState<any[]>([]);

  const handleClick = async (category: string) => {
    const res = await fetch(
      `https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`,
      { cache: "no-cache" }
    );

    const data = await res.json();
    setCategoryMeals(data.meals);
  };

  return (
    <div className="container">

      <h1 className="title"> Meals Categories</h1>

      
      <div className="grid">
        {meals.map((meal) => (
          <div
            key={meal.idCategory}
            className="card"
            onClick={() => handleClick(meal.strCategory)}
          >
            <h3>{meal.strCategory}</h3>
            <img src={meal.strCategoryThumb} width={150} />
            <p className="desc">
              {meal.strCategoryDescription?.slice(0, 80)}...
            </p>
          </div>
        ))}
      </div>

      
      <h2 style={{ marginTop: "50px" }}>Meals</h2>

      <div className="grid">
        {categoryMeals.map((meal) => (
          <div key={meal.idMeal} className="card">
            <h4>{meal.strMeal}</h4>
            <img src={meal.strMealThumb} width={150} />
          </div>
        ))}
      </div>

    </div>
  );
}
