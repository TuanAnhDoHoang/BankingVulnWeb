import Login from "./components/Login/Login";
import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";
import Register from "./components/Register/Register";

import "./App.css";
import { createBrowserRouter, Navigate, RouterProvider } from "react-router-dom";
import Dashboard from "./components/Dashboard/Dashboard";
import Transfer from "./components/Transfer/Transfer";
import Profile from "./components/Profile/Profile";

const LoginPage = () => (
  <div className="app">
    <Header />
    <Login />
    <Footer />
  </div>
);

const RegisterPage = () => (
  <div className="app">
    <Header />
    <Register />
    <Footer />
  </div>
);

const router = createBrowserRouter([
  {
    path: "/",
    element: <Navigate to={"/login"} replace />,
  },
  {
    path: "/login",
    element: <LoginPage />,
  },
  {
    path: "/register",
    element: <RegisterPage />,
  },
  {
    path: "/dashboard",
    element: <Dashboard />,
  },
  {
    path: "/transfer",
    element: <Transfer />,
  },
  {
    path: "/profile",
    element: <Profile />,
  },
]);

const App = () => {
  return <RouterProvider router={router} />;
}
export default App;