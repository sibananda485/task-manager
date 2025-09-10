import { RouterProvider } from "react-router-dom";

import { router } from "./Routes";
import axios from "axios";

axios.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

axios.interceptors.response.use(
  (response) => response, // Pass through successful responses
  (error) => {
    if (
      error.response &&
      error.response.status === 401 &&
      (error.response.data.message == "Invaid Token" ||
        error.response.data.error == "Unauthorized")
    ) {
      localStorage.removeItem("token"); // Clear the token
      window.location.href = "/"; // Redirect to login page
    }
    return Promise.reject(error);
  }
);

export default function App() {
  return <RouterProvider router={router} />;
}
