import React from 'react';
import { SlLike } from 'react-icons/sl';
import { useLoaderData } from 'react-router';

const RecipeDetails = () => {
  const recipe = useLoaderData();
  console.log(recipe)


  return (
    <div className="card card-side m-12 bg-green-50 shadow-sm">
  <figure>
    <img
      className='w-xl'
      src={recipe.image}
      alt="Movie" />
  </figure>
  <div className="card-body">
     <h1>{recipe.title}</h1>
      <p><strong>Cuisine:</strong> {recipe.cuisine}</p>
      <p><strong>Preparation Time:</strong> {recipe.prepTime} minutes</p>
      <p>Ingredients: {recipe.ingredients}</p>
      <h3>Instructions:</h3>
      <p>{recipe.instructions}</p>
      <button><SlLike/></button>
  </div>
</div>
  
  );
};

export default RecipeDetails;
