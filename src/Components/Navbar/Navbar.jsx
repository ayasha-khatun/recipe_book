import { useState } from "react";
import { NavLink } from "react-router";
import { FaBars, FaTimes } from "react-icons/fa";
import logo from '../../assets/logo.png'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const centerLinks = (
    <>
      <NavLink
        to="/"
        className={({ isActive }) =>
          isActive ? "text-green-500 font-semibold" : "hover:text-green-500"
        }
      >
        Home
      </NavLink>
      <NavLink
        to="/allRecipes"
        className={({ isActive }) =>
          isActive ? "text-green-500 font-semibold" : "hover:text-green-500"
        }
      >
        All Recipes
      </NavLink>
      <NavLink
        to="/addRecipe"
        className={({ isActive }) =>
          isActive ? "text-green-500 font-semibold" : "hover:text-green-500"
        }
      >
        Add Recipes
      </NavLink>
      <NavLink
        to="/myRecipes"
        className={({ isActive }) =>
          isActive ? "text-green-500 font-semibold" : "hover:text-green-500"
        }
      >
        My Recipes
      </NavLink>
    </>
  );

  const authLinks = (
    <>
      <NavLink
        to="/auth/login"
        className="text-white font-semibold bg-green-500 px-5 py-2 rounded-2xl"
      >
        Login
      </NavLink>
      
    </>
  );

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-1 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center">
          <img className="w-20 h-18" src={logo} alt="" />
          <p className="-ml-3 text-2xl font-bold text-gray-600">Recipe Book</p>
        </div>

        {/* Center Nav */}
        <div className="hidden md:flex space-x-6 text-sm justify-center flex-1">
          {centerLinks}
        </div>

        {/* Auth Buttons */}
        <div className="hidden md:flex space-x-4 text-sm ml-auto">
          {authLinks}
        </div>

        {/* Mobile Menu Toggle */}
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)} className="text-2xl text-orange-600">
            {isOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden flex flex-col gap-4 px-4 pb-4 text-sm">
          <div className="flex flex-col gap-2 border-b pb-2">{centerLinks}</div>
          <div className="flex flex-col gap-2">{authLinks}</div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
