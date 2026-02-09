import React from "react";
import { createRoot } from "react-dom/client";
import App from "./app";       

import "bootstrap/dist/css/bootstrap.min.css";
import "@fortawesome/fontawesome-free/css/all.min.css";


const container = document.getElementById("app");
const root = createRoot(container);

root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
