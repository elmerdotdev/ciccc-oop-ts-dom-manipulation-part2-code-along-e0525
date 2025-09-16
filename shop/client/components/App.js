import { Component } from "../common/Component.js";
import { ProductList } from "./ProductList.js";
import { Cart } from "./Cart.js";
import { CartCounter } from "./CartCounter.js";

export class App extends Component {
  render() {
    const app = document.createElement('div')
    app.classList.add("container")
    app.innerHTML = `
      <div class="header">
        <strong>Number of Products in Cart: </strong>
      </div>
      <main></main>
      <aside class="sidebar"></aside>
      <div class="footer"></div>
    `

    // Create instances and bind to DOM
    const productList = new ProductList({
        cartContext: this.props.cartContext
      })
    productList.mount(app.querySelector('main'))

    const cart = new Cart({
        cartContext: this.props.cartContext
      }).render()
    app.querySelector('.sidebar').appendChild(cart)

    const cartCounter = new CartCounter({
        cartContext: this.props.cartContext
      }).render()
    app.querySelector('.header').appendChild(cartCounter)

    return app
  }
}