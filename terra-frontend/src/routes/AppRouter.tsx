import { LandingPage } from "@/app/landing/LandingPage";
import { createBrowserRouter } from "react-router";

const terraRouter = createBrowserRouter([
    {
        path: "/",
        element: <LandingPage />,
    },

    {
        path: "/home",
        element: <div>Home</div>,
    },
]);

export default terraRouter;