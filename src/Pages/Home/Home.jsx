import Banner from '../../Components/Banner/Banner';
import { Link } from 'react-router';
import RecipeCard from '../../Components/RecipeCard/RecipeCard';
import { useEffect, useState } from 'react';

const Home = () => {
    const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://recipe-book-server-orcin.vercel.app/recipes-top')
      .then(res => {
        if (!res.ok) throw new Error('Failed to fetch');
        return res.json();
      })
      .then(data => {
        setRecipes(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <span className="loading loading-spinner loading-lg"></span>
      </div>
    );
  }

    return (
        <div>
            <Banner />
            <section className="max-w-7xl mx-auto px-4 py-12">
                <div className="text-center mb-8">
                    <h2 className="text-3xl font-bold text-orange-600 mb-2">Top Recipes</h2>
                    <p className="text-gray-600">Check out the most liked recipes by our community!</p>
                </div>
                <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6'>
                    {
                        recipes.map(recipe => (
                            <RecipeCard key={recipe._id} recipe={recipe} />
                        ))
                    }
                </div>
                <div className="text-center mt-10">
                    <Link
                        to="/allRecipes"
                        className="inline-block bg-orange-500 text-white px-6 py-2 rounded hover:bg-gray-900 transition"
                    >
                        See All Recipes
                    </Link>
                </div>
            </section>

            <section className="p-10 bg-green-50">
                <h2 className="text-2xl font-bold mb-10 text-green-700 text-center">Popular Categories</h2>
                <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 text-orange-500">
                    {[
                        { title: "Desserts", img: "https://i.ibb.co/gZJpNt9f/dessert.jpg" },
                        { title: "Seafood", img: "https://i.ibb.co/GvCkXcyn/sea.jpg" },
                        { title: "Vegan", img: "https://i.ibb.co/v4yXNhDg/toast.jpg" },
                        { title: "BBQ", img: "https://i.ibb.co/ccqYQpSj/bbq.jpg" },
                    ].map((cat, i) => (
                        <div key={i} className="bg-white rounded shadow hover:shadow-md transition overflow-hidden">
                            <img src={cat.img} alt={cat.title} className="h-40 w-full object-cover" />
                            <h3 className="text-lg font-semibold text-center py-3">{cat.title}</h3>
                        </div>
                    ))}
                </div>
            </section>

            <section className="mt-10 p-10 rounded-lg">
                <h2 className="text-2xl text-green-700 font-bold text-center mb-8">Why You’ll Love Us</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                    <div className="p-6 rounded shadow bg-green-50">
                        <div className="text-4xl mb-2">🍽️</div>
                        <h3 className="font-bold text-orange-500 text-lg">Easy to Use</h3>
                        <p className="text-gray-600 mt-2">Our app is simple, fast, and user-friendly—ideal for all cooks!</p>
                    </div>
                    <div className="p-6 rounded shadow bg-green-50">
                        <div className="text-4xl mb-2">🧑‍🍳</div>
                        <h3 className="font-bold text-orange-500 text-lg">Personal Recipe Space</h3>
                        <p className="text-gray-600 mt-2">Save your own creations and access them anytime.</p>
                    </div>
                    <div className="bg-green-50 p-6 rounded shadow">
                        <div className="text-4xl mb-2">🌐</div>
                        <h3 className="font-bold text-orange-500 text-lg">Global Recipes</h3>
                        <p className="text-gray-600 mt-2">Explore diverse cuisines from around the world.</p>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
