import { App } from "./components/App.js";
import { CartContext } from "./contexts/CartContext.js";

const root = document.getElementById('root')

// Create cart context instance
const cartContext = new CartContext()

// Create app instance and pass down cart context
const app = new App({ cartContext })

app.mount(root)