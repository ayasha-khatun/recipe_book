import React from 'react';
import { useLoaderData } from 'react-router';
import AllRecipeCard from '../AllRecipeCard/AllRecipeCard';
import CuisineFilter from './../CuisineFilter/CuisineFilter';

const CuisineRecipes = () => {
  const recipes = useLoaderData();

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-center mb-8">Filtered Recipes</h1>
      <CuisineFilter />
      <div>
        {recipes.map(recipe => (
          <AllRecipeCard key={recipe.id} recipe={recipe} />
        ))}
      </div>
    </div>
  );
};

export default CuisineRecipes;