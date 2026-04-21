import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./index.css";

// Force dark mode for the bold modern theme
document.documentElement.classList.add("dark");
document.documentElement.style.colorScheme = "dark";

createRoot(document.getElementById("root")).render(<App />);
