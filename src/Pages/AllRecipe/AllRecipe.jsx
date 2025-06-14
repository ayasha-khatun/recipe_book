import { useEffect, useState } from 'react';
import AllRecipeCard from '../../Components/AllRecipeCard/AllRecipeCard';
import CuisineFilter from '../../Components/CuisineFilter/CuisineFilter';

const AllRecipe = () => {
  const [recipes, setRecipes] = useState([]);
  const [filteredRecipes, setFilteredRecipes] = useState([]);
  const [selectedCuisine, setSelectedCuisine] = useState('All');

  useEffect(() => {
    fetch('https://recipe-book-server-orcin.vercel.app/recipes')
      .then(res => res.json())
      .then(data => {
        setRecipes(data);
        setFilteredRecipes(data);
      });
  }, []);

  useEffect(() => {
    if (selectedCuisine === 'All') {
      setFilteredRecipes(recipes);
    } else {
      const filtered = recipes.filter(
      recipe => recipe.cuisine === selectedCuisine
    );
      setFilteredRecipes(filtered);
    }
  }, [selectedCuisine, recipes]);

  return (
    <section className="max-w-7xl mx-auto px-4 py-12">
      <h2 className="text-3xl font-bold text-center text-green-800 mb-4">All Recipes</h2>
      <p className="text-gray-600 text-center mb-6 max-w-2xl mx-auto">
        Browse by category or cuisine and find your next dish!
      </p>

      <CuisineFilter selectedCuisine={selectedCuisine} setSelectedCuisine={setSelectedCuisine} />

      {/* Recipe Cards */}
      <div>
        {filteredRecipes.length ? (
          filteredRecipes.map(recipe => (
            <AllRecipeCard key={recipe._id} recipe={recipe} />
          ))
        ) : (
          <p className="text-center col-span-full text-gray-500">No recipes found.</p>
        )}
      </div>
    </section>
  );
};

export default AllRecipe;
