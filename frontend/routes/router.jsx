import { createBrowserRouter } from "react-router-dom";

import App from "../src/App.jsx";
import CreatePage from "./../src/pages/CreatePage";
import HomePage from "./../src/pages/HomePage";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />, // App jadi layout utama
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: "create",
        element: <CreatePage />,
      },
    ],
  },
]);

export default router;
