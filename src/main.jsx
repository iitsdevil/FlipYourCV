import React from "react";
import ReactDOM from "react-dom/client";
// Fonts are served from our own site, so visitors' IP addresses don't go to Google Fonts
import "@fontsource-variable/inter/index.css";
import "@fontsource-variable/space-grotesk/index.css";
import "@fontsource-variable/cairo/index.css";
import App from "./App.jsx";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
