import React from 'react';
import banner from '../../assets/banner.png'
import { Slide } from 'react-awesome-reveal';

const Banner = () => {
    return (
        <div className="relative bg-cover bg-center h-[80vh] flex items-center justify-center text-white" style={{ backgroundImage: `url(${banner})` }}>
      <div className=" w-full h-full absolute top-0 left-0"></div>
      <div className="relative z-10 text-center px-6 md:px-16">
        <Slide direction="left">
  <p className="text-lg text-gray-600">Explore 100+ recipes by top chefs!</p>
</Slide>
        <h1 className="text-4xl md:text-6xl font-bold mb-6 drop-shadow-lg">Welcome to the Recipe Book</h1>
        <p className="text-lg md:text-2xl mb-6 max-w-2xl mx-auto drop-shadow">Discover, share, and save your favorite recipes from around the world.</p>
        <button className="bg-green-500 text-white font-semibold py-2 px-6 rounded-full transition duration-300">
            Add Your Recipe
        </button>
      </div>
    </div>
    );
};

export default Banner;