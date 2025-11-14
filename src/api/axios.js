import axios from "axios";

const api = axios.create({
  baseURL: "https://dev.damyanticoldstorage.com/api/v1",
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 10000,
});

// ⭐ REQUEST INTERCEPTOR
api.interceptors.request.use(
  (config) => {
    // Get token from localStorage
    const user = JSON.parse(localStorage.getItem("user"));

    if (user?.token) {
      config.headers.Authorization = `Bearer ${user.token}`;
    }

    console.log(
      "API Request:",
      config.method?.toUpperCase(),
      config.url,
      "Token:",
      user?.token ? "Attached" : "No Token"
    );

    return config;
  },
  (error) => Promise.reject(error)
);

// ⭐ RESPONSE INTERCEPTOR
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error("API Error:", error.response?.data || error.message);

    // If token invalid → auto logout (optional)
    // if (error.response?.status === 401) {
    //   localStorage.removeItem("user");
    //   window.location.href = "/"; // redirect to login
    // }

    return Promise.reject(error);
  }
);

export default api;
