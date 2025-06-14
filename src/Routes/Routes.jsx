import {
  createBrowserRouter,
  RouterProvider,
} from "react-router";
import Root from "../Root/Root";
import Home from "../Pages/Home/Home";
import AddRecipe from "../Pages/AddRecipe/AddRecipe";
import AllRecipe from "../Pages/AllRecipe/AllRecipe";
import Login from "../Pages/Login/Login";
import Register from "../Pages/Register/Register";
import AuthLayout from "../Layout/AuthLayout";
import RecipeDetails from "../Components/RecipeDetails/RecipeDetails";
import PrivateRoute from "../Contexts/PrivateRoutes";
import ForgetPass from "../Components/ForgetPass";
import MyRecipes from "./../Pages/MyRecipe/MyRecipe";
import ErrorPage from "../Pages/ErrorPage/ErrorPage";
import CuisineRecipes from './../Components/CuisineRecipes/CuisineRecipes';

const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    errorElement: <ErrorPage></ErrorPage>,
    children:[
       {
            index: true,
            Component: Home
        },
        {
            path: 'allRecipes',
            loader: () => fetch('https://recipe-book-server-orcin.vercel.app/recipes'),
            Component:AllRecipe
        },
        {
            path: 'cuisine/:cuisine',
            loader: ({ params }) =>
                fetch(`https://recipe-book-server-orcin.vercel.app/recipes?cuisine=${params.cuisineType}`),
            element: <CuisineRecipes />
        },

        {
            path: 'addRecipe',
            element: (
                <PrivateRoute>
                <AddRecipe></AddRecipe>
                </PrivateRoute>
            )
        },
       
       
        {
            path:'myRecipes',
             element: (
                <PrivateRoute>
                <MyRecipes></MyRecipes>
                </PrivateRoute>
            )
        },
        {
            path: 'recipeDetails/:id',
            loader: ({params}) => fetch(`https://recipe-book-server-orcin.vercel.app/recipes/${params.id}`),
            Component: RecipeDetails
        }

    ]
  },
  {
      path: 'auth',
      Component: AuthLayout,
      errorElement: <ErrorPage></ErrorPage>,
      children:[
        {
            path: '/auth/login',
            Component: Login
        },
        {
            path: '/auth/register',
            Component: Register
        }
      ]

   },
   {
    path: 'forget',
    Component: ForgetPass,
    errorElement: <ErrorPage></ErrorPage>
   }
   
]);

export default router;