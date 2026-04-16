import { createBrowserRouter } from "react-router";
import MainLayout from "../layout/MainLayout";
import Homepage from "../pages/homepage/Homepage";
import AllBooks from '../Components/homepage/AllBooks';
import Books from "../pages/books/Books"
import BookDetails from "../pages/bookDetails/BookDetails";
import ErrorPage from "../pages/error/ErrorPage";

export const router = createBrowserRouter([
    {
        path: '/',
        element: <MainLayout></MainLayout>,
        errorElement: <ErrorPage />,
        children: [
            {
                index: true,
                element: <Homepage></Homepage>
            },
            {
                path: '/books',
                element: <Books></Books>
            },
            {
                path: '/bookDetails/:bookId',
                Component: BookDetails,
                loader: () => fetch('/booksData.json')
            }
        ]

    }
])