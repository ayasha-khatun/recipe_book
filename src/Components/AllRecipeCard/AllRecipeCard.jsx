import React from 'react';
import { BiLike } from 'react-icons/bi';
import { Link } from 'react-router';

const AllRecipeCard = ({recipe}) => {
    return (
        <div className="shadow-md rounded-lg overflow-hidden flex bg-green-50 my-6 p-2 items-center">
  {/* Image section */}
  <img
    src={recipe.image}
    alt={recipe.title}
    className="w-40 h-28 object-cover rounded" // Smaller image
  />

  {/* Content section */}
  <div className="px-20 p-4 flex justify-between items-center w-full">
    <div>
      <h3 className="text-lg font-semibold text-green-700 mb-1">{recipe.title}</h3>
      <p className="text-gray-700 text-sm">Preparation Time: {recipe.prepTime} min</p>
      <div className="text-gray-700"> Likes: {recipe.likes || 0}
      </div>
    </div>

    <Link
      to={`/recipeDetails/${recipe._id}`}
      className="ml-4 text-center bg-green-500 text-white py-2 px-4 rounded hover:bg-orange-700 transition"
    >
      See Details
    </Link>
  </div>
</div>

    );
};

export default AllRecipeCard;