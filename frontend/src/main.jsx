import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import "./utils/eval";


/**
 * Health check endpoint
 * Used by Docker & deployment monitoring
 */
if (window.location.pathname === "/health") {
  document.body.innerText = "OK";
} else {
  createRoot(document.getElementById("root")).render(
    <StrictMode>
      <App />
    </StrictMode>
  );
}
