import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "../assets/tokens.css";
import "../assets/components.css";
import "../styles.css";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
