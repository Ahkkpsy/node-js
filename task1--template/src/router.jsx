import { createBrowserRouter } from "react-router-dom";

import App from "./App";
import Aboutus from "./components/Aboutus";
import ListPosts from "./components/ListPost";

const router = createBrowserRouter([
    {path: "/",element: <App />},
    {path: "/aboutus",element: <Aboutus />},
    {path: "/posts",element: <ListPosts />}
]);

export default router;