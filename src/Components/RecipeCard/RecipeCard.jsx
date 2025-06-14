import React from 'react';
import { Link } from 'react-router';

const RecipeCard = ({recipe}) => {
    const {image, title, cuisine, likes } = recipe;
    return (
      <div className="card bg-base-100 shadow-sm">
            <figure>
                <img className=' h-72'
                src={image}
                alt="Shoes" />
            </figure>
            <div className="card-body">
                <h2 className="card-title text-orange-600">{title}</h2>
                <p>Cuisine Type: {cuisine}</p>
                <p>Like Count: { likes || 0}</p>
                <div className="card-actions justify-center">
                <Link to={`/recipeDetails/${recipe._id}`} className="btn bg-green-400 text-white font-bold w-full">See Details</Link>
                </div>
            </div>
        </div>

      
        
        
    );
};

export default RecipeCard;