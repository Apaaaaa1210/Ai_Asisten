import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import AIChatUI from "../src/AIChatUI";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AIChatUI />
  </StrictMode>
);
