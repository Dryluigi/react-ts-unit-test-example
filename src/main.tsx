import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { Toaster } from "./components/ui/sonner.tsx";
import { AuthStoreProvider } from "./modules/auth/core/authProvider.tsx";
import { AuthRepository } from "./modules/auth/repository/auth-repository.ts";

const authRepository = new AuthRepository();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <AuthStoreProvider repo={authRepository}>
      <App />
      <Toaster />
    </AuthStoreProvider>
  </StrictMode>
);
