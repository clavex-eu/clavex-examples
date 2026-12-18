import React from "react";
import ReactDOM from "react-dom/client";
import { ClavexProvider } from "@clavex/react";
import "@clavex/ui/styles.css";
import App from "./App.js";

// The provider consumes a one-time authorization code on mount.
ReactDOM.createRoot(document.getElementById("root")!).render(
  <ClavexProvider
    issuer={import.meta.env.VITE_CLAVEX_URL}
    clientId={import.meta.env.VITE_CLAVEX_CLIENT_ID}
  >
    <React.StrictMode>
      <App />
    </React.StrictMode>
  </ClavexProvider>,
);
