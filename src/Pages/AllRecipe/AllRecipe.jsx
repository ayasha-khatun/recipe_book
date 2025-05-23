import React from 'react';
import { useLoaderData } from 'react-router';
import AllRecipeCard from '../../Components/AllRecipeCard/AllRecipeCard';

const AllRecipe = () => {
    const recipes = useLoaderData();
    console.log(recipes)
    return (
        <section className="max-w-7xl mx-auto px-4 py-12">
            <h2 className="text-3xl font-bold text-center text-green-800 mb-4">All Recipes</h2>
            <p className="text-gray-600 text-center mb-10 max-w-2xl mx-auto">
                Dive into a world of flavors! Whether you're craving spicy, sweet, or savory, our global collection of user-submitted recipes will inspire your next kitchen adventure. Each recipe is crafted with love — discover new dishes and share your own!
            </p>

            {
                recipes.map(recipe=> <AllRecipeCard key={recipe._id} recipe={recipe}></AllRecipeCard>)
            }
            
        </section>
    );
};

export default AllRecipe;