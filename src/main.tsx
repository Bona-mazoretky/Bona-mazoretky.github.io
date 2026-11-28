import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { attemptChunkReload } from "./utils/chunkRecovery";

window.addEventListener("vite:preloadError", (event) => {
  if (attemptChunkReload()) {
    event.preventDefault();
  }
});

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
