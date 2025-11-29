import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { ErrorPage } from "./pages/ErrorPage";

import AppLayout from "./components/Layout/AppLayout"
import { Features } from "./pages/Features";
import { Pricing } from "./pages/Pricing";
import { Integration } from "./pages/Integration";
import { CaseStudy } from "./pages/CaseStudy";
import { ApiDocumentation } from "./pages/ApiDocumentation";
import { Home } from "./pages/Home";

import "./App.css";

const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    errorElement: <ErrorPage/>,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "features",
        element: <Features />,
      },
      {
        path: "pricing",
        element: <Pricing />,
      },
      {
        path: "integration",
        element: <Integration />,
      },
      {
        path: "case-study",
        element: <CaseStudy />,
      },
      {
        path: "api-documentation",
        element: <ApiDocumentation />,
      },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
