import {
  createBrowserRouter,
  RouterProvider,
} from "react-router";
import Root from "../Root/Root";
import Home from "../Pages/Home/Home";
import AddRecipe from "../Pages/AddRecipe/AddRecipe";
import AllRecipe from "../Pages/AllRecipe/AllRecipe";
import MyRecipe from './../Pages/MyRecipe/MyRecipe';
import Login from "../Pages/Login/Login";
import Register from "../Pages/Register/Register";
import AuthLayout from "../Layout/AuthLayout";

const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children:[
        {
            index: true,
            loader: () => fetch('http://localhost:3000/recipes'),
            Component: Home
        },
        {
            path: 'allRecipes',
            loader: () => fetch('http://localhost:3000/recipes'),
            Component:AllRecipe
        },
        {
            path: 'addRecipe',
            Component: AddRecipe
        },
        {
            path:'myRecipes',
            Component: MyRecipe
        },

    ]
  },
  {
      path: 'auth',
      Component: AuthLayout,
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

   }
]);

export default router;