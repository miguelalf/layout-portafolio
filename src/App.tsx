import Layout from "./Layout";
import Home from "./pages/Home";
import Works from "./pages/Works";
import Contact from "./pages/Contact";

import { createBrowserRouter, RouterProvider } from "react-router";

const router = createBrowserRouter([
  {
    Component: Layout,
    children: [
      { index: true, element: <Home /> },
      { path: "/home", element: <Home /> },
      { path: "/works", element: <Works /> },
      { path: "/contact", element: <Contact /> },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
