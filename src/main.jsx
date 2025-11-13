import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";

import "./index.css";

import { GoogleOAuthProvider } from "@react-oauth/google";
import { googleAuthConfig } from "./config/authConfig";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <GoogleOAuthProvider clientId={googleAuthConfig.clientId}>
      <App />
    </GoogleOAuthProvider>
  </React.StrictMode>
);
