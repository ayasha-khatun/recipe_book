import {
  createBrowserRouter,
  RouterProvider,
} from "react-router";
import Root from "../Root/Root";
import Home from "../Pages/Home/Home";
import AddRecipe from "../Pages/AddRecipe/AddRecipe";
import AllRecipe from "../Pages/AllRecipe/AllRecipe";
import MyRecipe from './../Pages/MyRecipe/MyRecipe';

const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children:[
        {
            index: true,
            // loader: () => fetch('')
            Component: Home
        },
        {
            path: 'allRecipe',
            Component:AllRecipe
        },
        {
            path: 'addRecipe',
            Component: AddRecipe
        },
        {
            path:'myRecipe',
            Component: MyRecipe
        }

    ]
  }
]);

export default router;