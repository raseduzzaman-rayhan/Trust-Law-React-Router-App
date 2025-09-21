import { createBrowserRouter } from "react-router";
import Root from "../../pages/Root/Root";
import ErrorPage from "../../pages/ErrorPage/ErrorPage";
import Home from "../../pages/Home/Home";
import LawyerDetails from "../../pages/LawyerDetails/LawyerDetails";
import MyBookings from "../../pages/MyBookings/MyBookings";
import Blogs from "../../pages/Blogs/Blogs";

export const router = createBrowserRouter([
    {
        path: "/",
        Component: Root,
        errorElement: <ErrorPage></ErrorPage>,
        children: [
            {
                index: true,
                path: "/",
                Component: Home
            },
            {
                path: "/lawyerDetails/:id",
                loader: () => fetch('./lawyersList.json'),
                Component: LawyerDetails
            },
            {
                path: "/myBookings",
                loader: () => fetch('./lawyersList.json'),
                Component: MyBookings
            },
            {
                path: "/blogs",
                loader: () => fetch('./blogs.json'),
                Component: Blogs
            }
        ]
    }
])