import Banner from '../../Components/Banner/Banner';
import { Link, useLoaderData } from 'react-router';
import RecipeCard from '../../Components/RecipeCard/RecipeCard';

const Home = () => {
    const recipes = useLoaderData();
    return (
        <div>
            <Banner></Banner>
             <section className="max-w-7xl mx-auto px-4 py-12">
                <div className="text-center mb-8">
                    <h2 className="text-3xl font-bold text-orange-600 mb-2">Top Recipes</h2>
                    <p className="text-gray-600">Check out the most liked recipes by our community!</p>
                </div>
                <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6'>
                    {
                        recipes.map(recipe =>(<RecipeCard key={recipe._id} recipe={recipe}></RecipeCard>) )
                    }
                </div>
                <div className="text-center mt-10">
                    <Link
                    to="/allRecipes"
                    className="inline-block bg-gray-800 text-white px-6 py-2 rounded hover:bg-gray-900 transition"
                    >
                    See All Recipes
                    </Link>
                </div>
            </section>    
        </div>
    );
};

export default Home;