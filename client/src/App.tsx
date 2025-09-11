import { RouterProvider } from "react-router-dom";

import { router } from "./Routes";
import axios from "axios";
import { Loader } from "lucide-react";
import { useEffect, useState } from "react";
import { useStore } from "./store/store";
import { BASE_URL } from "./constant";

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
  const user = useStore((state) => state.user);
  const setUser = useStore((state) => state.setUser);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    async function checkAuth() {
      if (localStorage.getItem("token")) {
        try {
          const res = await axios.get(BASE_URL + "/users/token");
          setUser(res.data);
        } catch {
          localStorage.removeItem("token");
          setUser(null);
        } finally {
          setLoading(false);
        }
      } else {
        setUser(null);
        setLoading(false);
      }
    }
    if (!user) {
      checkAuth();
    } else {
      setLoading(false);
    }
  }, [user, setUser]);
  if (loading) {
    return <Loader className="animate-spin mx-auto mt-24" />;
  }
  return <RouterProvider router={router} />;
}
