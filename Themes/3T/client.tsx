import { hydrateRoot } from "react-dom/client";
import App, { Boundary } from "./App";
import "./style.css";
hydrateRoot(
  document.getElementById("root")!,
  <Boundary>
    <App />
  </Boundary>,
);
