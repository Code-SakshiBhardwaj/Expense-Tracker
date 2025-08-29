import React, { lazy, Suspense } from "react";
import Header from "./components/Header";
import "./App.css";
import Footer from "./components/Footer";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "./components/Layout";
import NotFound from "./components/NotFound";
import { useTheme } from "./store/ThemeContext";

const Dashboard = lazy(() => import("dashboard/App"));
const Budget = lazy(() => import("budget/App"));
const Transactions = lazy(() => import("transactions/App"));

const App = () => {
  const { theme } = useTheme();
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Layout />,
      errorElement: <NotFound />,
      children: [
        {
          path: "/",
          element: <Dashboard />,
        },
        {
          path: "/dashboard",
          element: <Dashboard />,
        },
        {
          path: "/transactions",
          element: <Transactions theme={theme} />,
        },
        {
          path: "/budget",
          element: <Budget />,
        },
      ],
    },
  ]);
  return (
    <RouterProvider router={router}>
      <Header />
      <Suspense fallback={<p>is loading...</p>}>
        <Dashboard />
      </Suspense>
      <Suspense fallback={<p>is loading...</p>}>
        <Transactions />
      </Suspense>
      <Suspense fallback={<p>is loading...</p>}>
        <Budget />
      </Suspense>
      <Footer />
    </RouterProvider>
  );
};

export default App;
