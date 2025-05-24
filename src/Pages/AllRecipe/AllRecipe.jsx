import React, { useEffect, useState } from 'react';
import axios from 'axios';
import AllRecipeCard from '../../Components/AllRecipeCard/AllRecipeCard';

const AllRecipe = () => {
  const [recipes, setRecipes] = useState([]);
  const [categories, setCategories] = useState(["All"]);
  const [cuisines, setCuisines] = useState(["All"]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedCuisine, setSelectedCuisine] = useState("All");

  // Fetch categories
  useEffect(() => {
    axios.get('http://localhost:3000/categories')
      .then(res => setCategories(res.data));
  }, []);

  // Fetch cuisines
  useEffect(() => {
    axios.get('http://localhost:3000/cuisines')
      .then(res => setCuisines(res.data));
  }, []);

  // Fetch recipes with filters
  useEffect(() => {
    let url = 'http://localhost:3000/recipes';
    const params = new URLSearchParams();

    if (selectedCategory !== "All") {
      params.append("category", selectedCategory);
    }
    if (selectedCuisine !== "All") {
      params.append("cuisine", selectedCuisine);
    }

    axios.get(`${url}?${params.toString()}`)
      .then(res => setRecipes(res.data));
  }, [selectedCategory, selectedCuisine]);

  return (
    <section className="max-w-7xl mx-auto px-4 py-12">
      <h2 className="text-3xl font-bold text-center text-green-800 mb-4">All Recipes</h2>
      <p className="text-gray-600 text-center mb-6 max-w-2xl mx-auto">
        Browse by category or cuisine and find your next dish!
      </p>


     

      {/* Recipe Cards */}
      <div>
        {recipes.length ? (
          recipes.map(recipe => <AllRecipeCard key={recipe._id} recipe={recipe} />)
        ) : (
          <p className="text-center col-span-full text-gray-500">No recipes found with current filters.</p>
        )}
      </div>
    </section>
  );
};

export default AllRecipe;
