// Import App component
import { App } from "./components/App.js";

// Assign root element to constant
const root = document.getElementById("root")

// Create an instance of App
const app = new App()

// Load App component into root
app.mount(root)