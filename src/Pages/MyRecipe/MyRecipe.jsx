import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../../Contexts/AuthContexts';
import Swal from 'sweetalert2';
import { useNavigate } from 'react-router'; // Fixed import

const MyRecipes = () => {
  const { user } = useContext(AuthContext);
  const [recipes, setRecipes] = useState([]);
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const navigate = useNavigate(); // Fixed: useNavigate is a function

  useEffect(() => {

    if(user?.email){
      fetch(`https://recipe-book-server-orcin.vercel.app/my-recipes?email=${user.email}`, { // Changed endpoint to /my-recipes
        headers: {
          authorization: `Bearer ${localStorage.getItem('accessToken')}`,
        },
      })
      .then((res) => {
        if(!res.ok) throw new Error('Failed to fetch recipes');
        return res.json();
      })
      .then((data) => setRecipes(data))
      .catch((err) => {
        Swal.fire('Error', err.message, 'error');
      });
    }
  }, [user, navigate]);

  const handleDelete = (id) => {
    Swal.fire({
      title: 'Are you sure?',
      text: "You want to delete this recipe?",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Yes, delete it!'
    }).then((result) => {
      if (result.isConfirmed) {
        fetch(`https://recipe-book-server-orcin.vercel.app/recipes/${id}`, { // Fixed: using recipe id instead of user._id
          method: 'DELETE',
          headers: {
            authorization: `Bearer ${localStorage.getItem('accessToken')}`,
          },
        })
        .then(res => {
          if(!res.ok) throw new Error('Failed to delete');
          return res.json();
        })
        .then(data => {
          if (data.deletedCount) {
            Swal.fire('Deleted!', 'Your recipe has been deleted.', 'success');
            setRecipes(recipes.filter(recipe => recipe._id !== id)); // Uncommented and fixed
          }
        })
        .catch(err => {
          Swal.fire('Error', err.message, 'error');
        });
      }
    });
  };

  const handleUpdateSubmit = (e) => {
    e.preventDefault();
    const form = e.target;
    const updatedRecipe = {
      image: form.image.value,
      title: form.title.value,
      ingredients: form.ingredients.value,
      instructions: form.instructions.value, // Fixed typo (was instruction)
      cuisineType: form.cuisineType.value, // Changed to match backend schema
      preparationTime: form.preparationTime.value, // Changed to match backend schema
      categories: form.categories.value.split(',').map(c => c.trim()),
      email: user.email
    };

    fetch(`https://recipe-book-server-orcin.vercel.app/recipes/${selectedRecipe._id}`, {
      method: 'PATCH', // Changed from PUT to PATCH
      headers: { 
        'Content-Type': 'application/json',
        authorization: `Bearer ${localStorage.getItem('accessToken')}`,
      },
      body: JSON.stringify(updatedRecipe)
    })
    .then(res => {
      if(!res.ok) throw new Error('Failed to update');
      return res.json();
    })
    .then(data => {
      if (data.modifiedCount > 0) {
        Swal.fire('Updated!', 'Recipe updated successfully!', 'success');
        setRecipes(prev =>
          prev.map(item =>
            item._id === selectedRecipe._id ? { ...item, ...updatedRecipe } : item
          )
        );
        setSelectedRecipe(null);
      }
    })
    .catch(err => {
      Swal.fire('Error', err.message, 'error');
    });
  };

  return (
    <div className="max-w-7xl mx-auto p-8">
      <h2 className="text-3xl font-bold text-center mb-6">My Recipes</h2>

      {recipes.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-xl mb-4">You haven't added any recipes yet!</p>
          <button onClick={() => navigate('/addRecipe')} className="btn bg-green-500 text-white">
            Add Your First Recipe
          </button>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {recipes.map(recipe => (
            <div key={recipe._id} className="card bg-base-100 shadow-xl">
              <figure>
                <img 
                  src={recipe.image || '/placeholder-recipe.jpg'} 
                  alt={recipe.title} 
                  className="w-full h-48 object-cover" 
                />
              </figure>
              <div className="card-body">
                <h2 className="card-title">{recipe.title}</h2>
                <p><strong>Ingredients:</strong> {recipe.ingredients}</p>
                <p><strong>Instructions:</strong> {recipe.instructions}</p>
                <p><strong>Cuisine:</strong> {recipe.cuisineType}</p>
                <p><strong>Prep Time:</strong> {recipe.preparationTime} minutes</p>
                <p><strong>Categories:</strong> {recipe.categories?.join(', ')}</p>
                <p><strong>Likes:</strong> {recipe.likes || 0}</p>

                <div className="card-actions justify-end mt-4">
                  <button 
                    onClick={() => setSelectedRecipe(recipe)} 
                    className="btn btn-sm bg-orange-500"
                  >
                    Update
                  </button>
                  <button 
                    onClick={() => handleDelete(recipe._id)} 
                    className="btn btn-sm btn-error"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Update Recipe Modal */}
      {selectedRecipe && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
          <div className="bg-white p-6 rounded-lg w-full max-w-md relative">
            <button 
              onClick={() => setSelectedRecipe(null)} 
              className="absolute top-2 right-2 text-xl"
            >
              ✖
            </button>
            <h3 className="text-2xl mb-4">Update Recipe</h3>
            <form onSubmit={handleUpdateSubmit} className="space-y-3">
              
              <input 
                name="image" 
                defaultValue={selectedRecipe.image} 
                placeholder="Image URL" 
                className="input input-bordered w-full" 
                required
              />
              <input 
                name="title" 
                defaultValue={selectedRecipe.title} 
                placeholder="Title" 
                className="input input-bordered w-full" 
                required
              />
              <textarea 
                name="ingredients" 
                defaultValue={selectedRecipe.ingredients} 
                placeholder="Ingredients (separate with commas)" 
                className="textarea textarea-bordered w-full" 
                required
              />
              <textarea 
                name="instructions" 
                defaultValue={selectedRecipe.instructions} 
                placeholder="Instructions" 
                className="textarea textarea-bordered w-full" 
                required
              />
              <select 
                name="cuisineType" 
                defaultValue={selectedRecipe.cuisineType} 
                className="select select-bordered w-full"
                required
              >
                <option value="">Select Cuisine</option>
                <option value="Italian">Italian</option>
                <option value="Mexican">Mexican</option>
                <option value="Indian">Indian</option>
                <option value="Chinese">Chinese</option>
                <option value="Others">Others</option>
              </select>
              <input 
                name="preparationTime" 
                defaultValue={selectedRecipe.preparationTime} 
                type="number" 
                placeholder="Preparation Time (minutes)" 
                className="input input-bordered w-full" 
                required
              />
              <input 
                name="categories" 
                defaultValue={selectedRecipe.categories?.join(', ')} 
                placeholder="Categories (comma separated)" 
                className="input input-bordered w-full" 
                required
              />
              <button type="submit" className="btn btn-success w-full">
                Update Recipe
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default MyRecipes;