// ============================================
// main.jsx - React Entry Point
// This is the FIRST file that runs in our React app.
// It mounts (attaches) the App component into the HTML page.
// ============================================

import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";        // Our main App component
import "./index.css";           // Global CSS reset

// ReactDOM.createRoot() finds the <div id="root"> in index.html
// and tells React to render our app inside it
ReactDOM.createRoot(document.getElementById("root")).render(
  // StrictMode helps catch bugs during development
  // It renders components twice in dev mode to highlight issues
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
