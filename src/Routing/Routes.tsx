import { createBrowserRouter } from "react-router-dom";
//users
import MainLayout from "../layout/MainLayout";
import Home from "../pages/Home/Home";
import AboutUs from "../pages/About/AboutUs";
import Catagories from "../pages/Catagories/Catagories";
import Instructors from "../pages/Instructor/Instructors";
import Contact from "../pages/Contact/Contact";
import Blog from "../pages/Blog/Blog";
import AddToCart from "../pages/Addtocart/AddToCart";
//auth
import Signup from "../pages/Auth/SignUp";
import Login from "../pages/Auth/Login";
import AuthLayout from "../layout/AuthLayout";
//admin

import Dashboard from "../pages/Admin/Dashboard";
import Category from "../pages/Admin/Category";
import Course from "../pages/Admin/Course";
import Leadership from "../pages/Admin/Leadership";
import Order from "../pages/Admin/Order";
import AdminLayout from "../layout/AdminLayout";
import AdminProtected from "../components/layout/AdminProtected";
import AllCourses from "../pages/Allcourses/AllCourses";
import AdminBlog from "../pages/Admin/Blog";
import OurLeadership from "../pages/Our-Leadership/OurLeadership";
import AdminContact from "../pages/Admin/AdminContact";
// import Contact from "../../pages/Admin/Contact";




const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "about",
        element: <AboutUs />,
      },
      {
        path: "catagories",
        element: <Catagories />,
      },
      {
        path: "allcourses",
        element: <AllCourses />,
      },
      {
        path: "addtocart",
        element: <AddToCart />,
      },
      {
        path: "instructors",
        element: <Instructors />,
      },
      {
        path: "ourleadership",
        element: <OurLeadership />,
      },
      {
        path: "contact",
        element: <Contact />,
      },
      {
        path: "blog",
        element: <Blog />,
      },
    ],
  },

  {
    path: "/auth",
    element: <AuthLayout />,
    children: [
      {
        path: "signup",
        element: <Signup />
      },
      {
        path: "login",
        element: <Login />
      },
    ],
  },

  {
    path: "/admin",
    element: <AdminProtected />,
    children: [
      {
        element: <AdminLayout />,
        children: [
          {
            index: true,
            element: <Dashboard />,
          },
          {
            path: "category",
            element: <Category />,
          },
          {
            path: "course",
            element: <Course />,
          },
          {
            path: "contact",
            element: <AdminContact />,
          },
          {
            path: "blog",
            element: <AdminBlog />,
          },
          {
            path: "leadership",
            element: <Leadership />,
          },
          {
            path: "order",
            element: <Order />,
          },
        ],
      },
    ],
  }
]);

export default router;