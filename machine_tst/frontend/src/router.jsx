import { createBrowserRouter } from "react-router-dom";

import Login from "./components/pages/Login";
import Register from "./components/pages/Register";
import Home from "./components/pages/Home";
import AddUrl from "./components/pages/AddUrl";
import EditUrl from "./components/pages/EditUrl";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";



const router = createBrowserRouter([
    {
        path: "/",
        element: <Login />
    },
    {
        path: "/register",
        element: <Register />
    },
    {
        path: "/home",
        element: (
            <ProtectedRoute>
                <Home />
            </ProtectedRoute>
        )
    },
    {
        path: "/add",
        element: (
            <ProtectedRoute>
                <AddUrl />
            </ProtectedRoute>
        )
    },
    {
        path: "/edit/:id",
        element: (
            <ProtectedRoute>
                <EditUrl />
            </ProtectedRoute>
        )
    }
]);

export default router;