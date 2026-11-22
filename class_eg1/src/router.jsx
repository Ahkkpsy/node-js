import { createBrowserRouter } from "react-router-dom";

import Count1 from './components/Count1';
import Count2 from './components/Count2';
import Count3 from './components/Count3';

const router = createBrowserRouter([
    {
        path: "/",
        element: <Count1 />
    },
    {
        path: "/Count2",
        element: <Count2 />
    },
    {
        path: "/Count3",
        element: <Count3 />
    }
]);

export default router;