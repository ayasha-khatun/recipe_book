import React, { useState, useContext } from 'react';
import Swal from 'sweetalert2';
import { AuthContext } from '../../Contexts/AuthContexts'; // 🔁 Update the path as needed
import { useNavigate } from 'react-router';

const AddRecipe = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    image: '',
    title: '',
    ingredients: '',
    instruction: '',
    cuisine: 'Italian',
    prepTime: '',
    categories: [],
    user
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    if (type === 'checkbox') {
      setFormData((prev) => ({
        ...prev,
        categories: checked
          ? [...prev.categories, value]
          : prev.categories.filter((cat) => cat !== value),
      }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleAddRecipe = (e) => {
    e.preventDefault();

    const newRecipe = {
      ...formData,
      email: user?.email || 'guest@recipe.com', // ✅ Include user email
    };

    fetch('https://recipe-book-server-orcin.vercel.app/recipes', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(newRecipe),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.insertedId || data.acknowledged) {
          Swal.fire({
            title: 'Recipe Added successfully!',
            icon: 'success',
          });

          // Optional: Reset form
          setFormData({
            image: '',
            title: '',
            ingredients: '',
            instruction: '',
            cuisine: 'Italian',
            prepTime: '',
            categories: [],
            like: ''
          });
        }
      });
  };

  return (
    <div className='max-w-7xl mx-auto p-24'>
      <div className='text-center p-12 space-y-4'>
        <h1 className='text-6xl'>Add New Recipe</h1>
        <p>
          Share your delicious creations with the community! Fill in the details below to add your recipe and inspire others to cook your masterpiece.
        </p>
      </div>
      <form onSubmit={handleAddRecipe}>
        <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
          <fieldset className='fieldset bg-base-200 border-base-300 rounded-box border p-4'>
            <label className='label'>Recipe Image</label>
            <input
              type='text'
              name='image'
              className='input w-full'
              placeholder='Image URL'
              value={formData.image}
              onChange={handleChange}
              required
            />
          </fieldset>
          <fieldset className='fieldset bg-base-200 border-base-300 rounded-box border p-4'>
            <label className='label'>Recipe Title</label>
            <input
              type='text'
              name='title'
              className='input w-full'
              placeholder='e.g. Grilled Chicken'
              value={formData.title}
              onChange={handleChange}
              required
            />
          </fieldset>
          <fieldset className='fieldset bg-base-200 border-base-300 rounded-box border p-4'>
            <label className='label'>Recipe Ingredients</label>
            <textarea
              className='input w-full'
              name='ingredients'
              placeholder='Ingredients'
              value={formData.ingredients}
              onChange={handleChange}
              required
            />
          </fieldset>
          <fieldset className='fieldset bg-base-200 border-base-300 rounded-box border p-4'>
            <label className='label'>Recipe Instructions</label>
            <textarea
              className='input w-full'
              name='instruction'
              placeholder='Instructions'
              value={formData.instruction}
              onChange={handleChange}
              required
            />
          </fieldset>
          <fieldset className='fieldset bg-base-200 border-base-300 rounded-box border p-4'>
            <label className='label'>Cuisine Type</label>
            <select
              name='cuisine'
              className='input w-full'
              value={formData.cuisine}
              onChange={handleChange}
            >
              <option value='Italian'>Italian</option>
              <option value='Mexican'>Mexican</option>
              <option value='Indian'>Indian</option>
              <option value='Chinese'>Chinese</option>
              <option value='Others'>Others</option>
            </select>
          </fieldset>
          <fieldset className='fieldset bg-base-200 border-base-300 rounded-box border p-4'>
            <label className='label'>Preparation Time (in minutes)</label>
            <input
              type='number'
              name='prepTime'
              className='input w-full'
              placeholder='e.g. 30'
              value={formData.prepTime}
              onChange={handleChange}
              required
            />
          </fieldset>
        </div>

        <fieldset className='flex gap-4 my-6 flex-wrap'>
          {['Breakfast', 'Lunch', 'Dinner', 'Dessert', 'Vegan'].map((category) => (
            <label className='flex items-center gap-2' key={category}>
              <input
                type='checkbox'
                value={category}
                checked={formData.categories.includes(category)}
                onChange={handleChange}
              />
              {category}
            </label>
          ))}
        </fieldset>

        <input
          type='submit' onClick={() => navigate('/allRecipes')}
          className='btn w-full bg-green-400 text-white'
          value='Add Recipe'
        />
      </form>
    </div>
  );
};

export default AddRecipe;
