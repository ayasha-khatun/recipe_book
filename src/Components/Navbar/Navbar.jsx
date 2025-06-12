import { useContext, useEffect, useState } from "react";
import { NavLink, useNavigate } from "react-router";
import { FaBars, FaTimes } from "react-icons/fa";
import logo from "../../assets/logo.png";
import { AuthContext } from "../../Contexts/AuthContexts";
import ThemeToggle from "../ThemeTroggle/ThemeTroggle";

const Navbar = () => {
  const { user, logOut } = useContext(AuthContext);
  const [isOpen, setIsOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const navigate = useNavigate();

  // Fetch user from backend or fallback to Firebase user object
  useEffect(() => {
    if (user?.email) {
      fetch("http://localhost:3000/users")
        .then((res) => res.json())
        .then((data) => {
          const matched = data.find((u) => u.email === user.email);
          if (matched) {
            setCurrentUser(matched);
          } else {
            // Fallback for Google login or missing user in DB
            setCurrentUser({
              name: user.displayName,
              email: user.email,
              photo: user.photoURL,
            });
          }
        });
    } else {
      setCurrentUser(null); // Clear user on logout
    }
  }, [user]);

  const handleLogout = () => {
    logOut().then(() => navigate("/"));
  };

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 py-1 flex items-center justify-between">
        {/* Logo and Title */}
        <div className="flex items-center">
          <img className="w-20 h-18" src={logo} alt="logo" />
          <p className="-ml-3 text-2xl font-bold text-gray-600 dark:text-white">Recipe Book</p>
        </div>

        {/* Center Nav Links (Desktop) */}
        <div className="hidden md:flex space-x-6 text-sm justify-center flex-1">
          <NavLink to="/" className={({ isActive }) => isActive ? "text-green-500 font-semibold dark:text-orange-400" : "hover:text-green-500 dark:hover:text-orange-400"}>Home</NavLink>
          <NavLink to="/allRecipes" className={({ isActive }) => isActive ? "text-green-500 font-semibold dark:text-orange-400" : "hover:text-green-500 dark:hover:text-orange-400"}>All Recipes</NavLink>
          {user && (
            <>
              <NavLink to="/addRecipe" className={({ isActive }) => isActive ? "text-green-500 font-semibold dark:text-orange-400" : "hover:text-green-500 dark:hover:text-orange-400"}>Add Recipe</NavLink>
              <NavLink to="/myRecipes" className={({ isActive }) => isActive ? "text-green-500 font-semibold dark:text-orange-400" : "hover:text-green-500 dark:hover:text-orange-400"}>My Recipes</NavLink>
            </>
          )}
        </div>

        {/* Auth Buttons and Profile Photo (Desktop) */}
        <div className="hidden md:flex space-x-4 text-sm ml-auto items-center">
          <ThemeToggle />
          {!user ? (
            <>
              <NavLink to="/auth/login" className="text-white font-semibold bg-green-500 px-5 py-2 rounded-2xl">Login</NavLink>
              <NavLink to="/auth/register" className="text-white font-semibold bg-orange-500 px-5 py-2 rounded-2xl">Register</NavLink>
            </>
          ) : (
            <>
              <div className="relative group cursor-pointer">
                <img
                  src={currentUser?.photo || "https://i.ibb.co/2WzXgFh/default-avatar.png"}
                  alt="profile"
                  className="w-10 h-10 rounded-full border border-gray-300"
                />
                <div className="absolute right-0 mt-12 w-48 bg-white border rounded shadow-md opacity-0 group-hover:opacity-100 transition-opacity px-3 py-2 text-sm text-gray-700">
                  {currentUser?.email}
                </div>
              </div>
              <button onClick={handleLogout} className="text-white font-semibold bg-red-500 px-5 py-2 rounded-2xl hover:bg-red-600 transition">Logout</button>
            </>
          )}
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
          <NavLink to="/" className={({ isActive }) => isActive ? "text-green-500 font-semibold" : "hover:text-green-500"}>Home</NavLink>
          <NavLink to="/allRecipes" className={({ isActive }) => isActive ? "text-green-500 font-semibold" : "hover:text-green-500"}>All Recipes</NavLink>
          {user && (
            <>
              <NavLink to="/addRecipe" className={({ isActive }) => isActive ? "text-green-500 font-semibold" : "hover:text-green-500"}>Add Recipe</NavLink>
              <NavLink to="/myRecipes" className={({ isActive }) => isActive ? "text-green-500 font-semibold" : "hover:text-green-500"}>My Recipes</NavLink>
            </>
          )}
          {!user ? (
            <>
              <button onClick={() => document.documentElement.classList.toggle("dark")} className="ml-auto px-4 py-2 bg-gray-800 text-white rounded">Toggle Theme</button>
              <NavLink to="/auth/login" className="text-white font-semibold bg-green-500 px-5 py-2 rounded-2xl">Login</NavLink>
              <NavLink to="/auth/register" className="text-white font-semibold bg-orange-500 px-5 py-2 rounded-2xl">Register</NavLink>
            </>
          ) : (
            <button onClick={handleLogout} className="text-white font-semibold bg-red-500 px-5 py-2 rounded-2xl hover:bg-red-600 transition">Logout</button>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
