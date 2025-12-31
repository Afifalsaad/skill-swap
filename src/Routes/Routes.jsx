import { createBrowserRouter } from "react-router";

import Error from "./Components/Error/Error";
import Home from "../Layouts/Home";
import Details from "./Components/Details/Details";
import HomeLayout from "../Layouts/HomeLayout";
import Login from "./Components/Login/Login";
import Booking from "../Pages/Booking";
import Register from "../Pages/Register";
import PrivateRoute from "../Provider/PrivateRoute";
import Profile from "../Pages/Profile";
import UpdateProfile from "../Pages/UpdateProfile";
import ForgetPassword from "../Pages/ForgetPassword";

const router = createBrowserRouter([
  {
    path: "/",
    Component: HomeLayout,
    children: [
      {
        path: "/",
        Component: Home,
      },
      {
        path: "/details/:id",
        element: (
          <PrivateRoute>
            <Details></Details>
          </PrivateRoute>
        ),
        loader: () => fetch("/data.json"),
      },
      {
        path: "/login",
        Component: Login,
      },
      {
        path: "/booking",
        element: (
          <PrivateRoute>
            <Booking></Booking>
          </PrivateRoute>
        ),
      },
      {
        path: "/register",
        Component: Register,
      },
      {
        path: "/profile",
        element: (
          <PrivateRoute>
            <Profile></Profile>
          </PrivateRoute>
        ),
      },
      {
        path: "/updateProfile",
        element: (
          <PrivateRoute>
            <UpdateProfile></UpdateProfile>
          </PrivateRoute>
        ),
      },
      {
        path: "/forgetPassword",
        Component: ForgetPassword,
      },
    ],
  },

  {
    path: "/*",
    Component: Error,
  },
]);

export default router;
