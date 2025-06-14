import React, { useContext, useState, useEffect } from 'react';
import { SlLike } from 'react-icons/sl';
import { useLoaderData, useParams } from 'react-router';
import { AuthContext } from '../../Contexts/AuthContexts';
import Swal from 'sweetalert2';

const RecipeDetails = () => {
  const loadedRecipe = useLoaderData(); // From React Router loader
  const { id } = useParams();
  const { user } = useContext(AuthContext);

  const [recipe, setRecipe] = useState(loadedRecipe);
  const [likeCount, setLikeCount] = useState(loadedRecipe.likes || 0);

  useEffect(() => {
    fetch(`https://recipe-book-server-orcin.vercel.app/recipes/${id}`)
      .then(res => res.json())
      .then(data => {
        setRecipe(data);
        setLikeCount(data.likes || 0);
      });
  }, [id]);

  const handleLike = () => {
  // Prevent liking own recipe
  if (user?.email === recipe?.email) {
    return Swal.fire('Oops!', "You can't like your own recipe.", 'warning');
  }

  // Proceed to like
  fetch(`https://recipe-book-server-orcin.vercel.app/recipes/${id}/like`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
    },
  })
    .then(res => res.json())
    .then(data => {
      if (data.modifiedCount > 0) {
        setLikeCount(prev => prev + 1);
      }
    })
    .catch(() => {
      Swal.fire('Error', 'Something went wrong', 'error');
    });
};


  return (
    <div>
      {/* Like count display */}
        <p className="text-lg font-semibold text-green-600 mt-10 text-center">
          {likeCount} people interested in this recipe
        </p>
      <div className="card card-side m-8 bg-green-50 shadow-sm">
      <figure>
        <img className='w-xl' src={recipe.image} alt={recipe.title} />
      </figure>
      <div className="card-body">
        <h1 className="text-2xl font-bold">{recipe.title}</h1>
        <p><strong>Cuisine:</strong> {recipe.cuisine}</p>
        <p><strong>Preparation Time:</strong> {recipe.prepTime} minutes</p>
        <p><strong>Ingredients:</strong> {recipe.ingredients}</p>
        <h3 className="mt-2 font-semibold">Instructions:</h3>
        <p>{recipe.instructions}</p>

        

        {/* Like button */}
        <button
          onClick={handleLike}
          className="btn btn-outline btn-success flex items-center gap-2 mt-2"
          disabled={user?.email === recipe.email}
        >
          <SlLike /> Like
        </button>
      </div>
    </div>
    </div>
  );
};

export default RecipeDetails;
