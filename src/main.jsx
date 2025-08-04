import { createRoot } from "react-dom/client";
import "./assets/styles/main.css";
import MainComponent from "./components/MainComponent";

createRoot(document.getElementById("root")).render(
  <>
    <MainComponent />
  </>
);
