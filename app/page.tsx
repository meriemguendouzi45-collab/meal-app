import React from "react";
import Meal from "./components/Meal";

export default async function Page() {
  const products = await fetch(
    "https://www.themealdb.com/api/json/v1/1/categories.php",
    { cache: "no-cache" }
  );

  const data = await products.json();
  const meals = data.categories;

  return (
    <div>
      <h1>Meals Categories</h1>
      <Meal meals={meals} />
    </div>
  );
}
