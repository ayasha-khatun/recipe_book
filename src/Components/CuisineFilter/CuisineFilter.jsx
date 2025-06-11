// src/Components/CuisineFilter/CuisineFilter.jsx
import React from 'react';

const cuisines = ['All', 'Italian', 'Mexican', 'Indian', 'Chinese', 'Others'];

const CuisineFilter = ({ selectedCuisine, setSelectedCuisine }) => {
  return (
    <div className="flex flex-wrap justify-center gap-4 my-6">
      {cuisines.map((cuisine, index) => (
        <button
          key={index}
          onClick={() => setSelectedCuisine(cuisine)}
          className={`px-4 py-2 rounded-md text-white transition ${
            selectedCuisine === cuisine
              ? 'bg-orange-600'
              : 'bg-orange-400 hover:bg-orange-500'
          }`}
        >
          {cuisine}
        </button>
      ))}
    </div>
  );
};

export default CuisineFilter;
