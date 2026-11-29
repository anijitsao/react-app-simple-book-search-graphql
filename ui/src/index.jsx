import { createRoot } from "react-dom/client";

// components
import App from "./App";

// favicon
import { StrictMode } from "react";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
