import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../../Contexts/AuthContexts';
import Swal from 'sweetalert2';

const MyRecipes = () => {
  const { user } = useContext(AuthContext);
  const [recipes, setRecipes] = useState([]);
  const [selectedRecipe, setSelectedRecipe] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:3000/recipes?email=${user?.email}`)
      .then(res => res.json())
      .then(data => setRecipes(data));
  }, [user]);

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
        fetch(`http://localhost:3000/recipes/${user._id}`, {
          method: 'DELETE'
        })
          .then(res => res.json())
          .then(data => {
            if (data.deletedCount) {
              Swal.fire('Deleted!', 'Your recipe has been deleted.', 'success');
              // setRecipes(recipes.filter(recipe => recipe._id !== id));
            }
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
      instruction: form.instruction.value,
      cuisine: form.cuisine.value,
      prepTime: form.prepTime.value,
      categories: form.categories.value.split(',').map(c => c.trim()),
    };

    fetch(`http://localhost:3000/recipes/${selectedRecipe._id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updatedRecipe)
    })
      .then(res => res.json())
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
      });
  };

  return (
    <div className="max-w-7xl mx-auto p-8">
      <h2 className="text-3xl font-bold text-center mb-6">My Recipes</h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {recipes.map(recipe => (
          <div key={recipe._id} className="card bg-base-100 shadow-xl">
            <figure><img src={recipe.image} alt={recipe.title} className="w-full h-48 object-cover" /></figure>
            <div className="card-body">
              <h2 className="card-title">{recipe.title}</h2>
              <p><strong>Ingredients:</strong> {recipe.ingredients}</p>
              <p><strong>Instructions:</strong> {recipe.instruction}</p>
              <p><strong>Cuisine:</strong> {recipe.cuisine}</p>
              <p><strong>Prep Time:</strong> {recipe.prepTime} minutes</p>
              <p><strong>Categories:</strong> {recipe.categories?.join(', ')}</p>
              <p><strong>Likes:</strong> {recipe.likes || 0}</p>

              <div className="card-actions justify-between mt-4">
                <button onClick={() => setSelectedRecipe(recipe)} className="btn btn-sm btn-warning">Update</button>
                <button onClick={() => handleDelete(recipe._id)} className="btn btn-sm btn-error">Delete</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {selectedRecipe && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
          <div className="bg-white p-6 rounded-lg w-full max-w-md relative">
            <button onClick={() => setSelectedRecipe(null)} className="absolute top-2 right-2 text-xl">✖️</button>
            <h3 className="text-2xl mb-4">Update Recipe</h3>
            <form onSubmit={handleUpdateSubmit} className="space-y-3">
              <input name="image" defaultValue={selectedRecipe.image} placeholder="Image URL" className="input w-full" />
              <input name="title" defaultValue={selectedRecipe.title} placeholder="Title" className="input w-full" />
              <textarea name="ingredients" defaultValue={selectedRecipe.ingredients} placeholder="Ingredients" className="textarea w-full" />
              <textarea name="instruction" defaultValue={selectedRecipe.instruction} placeholder="Instruction" className="textarea w-full" />
              <input name="cuisine" defaultValue={selectedRecipe.cuisine} placeholder="Cuisine" className="input w-full" />
              <input name="prepTime" defaultValue={selectedRecipe.prepTime} type="number" placeholder="Prep Time" className="input w-full" />
              <input name="categories" defaultValue={selectedRecipe.categories?.join(', ')} placeholder="Categories (comma separated)" className="input w-full" />
              <button type="submit" className="btn btn-success w-full">Submit Update</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default MyRecipes;
