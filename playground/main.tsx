import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import "./playground.css";
import { Playground } from "./playground.js";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Playground />
  </StrictMode>,
);
