/**
 * React application entrypoint.
 * This file mounts the root `App` component into the HTML document and wires up the router and auth context.
 */

import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { App } from "./App";
import "./index.css";
import { AuthProvider } from "./context/AuthContext";

/**
 * Bootstraps the React component tree and attaches it to the `#root` element.
 * Wrapping `App` in `BrowserRouter` and `AuthProvider` keeps routing and auth state available throughout the app.
 */
ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <React.StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <App />
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
);

