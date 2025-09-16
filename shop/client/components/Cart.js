import { Component } from "../common/Component.js";

export class Cart extends Component {
  constructor(props) {
    super(props)
    this.state = {
      cart: []
    }
    this.updateCart = this.updateCart.bind(this)
    this.props.cartContext.subscribe(this.updateCart)
    this.productListElement = null
  }

  updateCart(cart) { // listener method
    this.state.cart = cart // update local cart state
    this.productListElement.innerHTML = "" // clear the html list
    this.state.cart.forEach(product => {
      const li = document.createElement('li')
      li.textContent = `${product.id}: ${product.name} - ${product.price} x ${product.quantity}`
      this.productListElement.appendChild(li)
    })
  }

  render() {
    const cartElement = document.createElement('div')
    cartElement.innerHTML = `
      <h3>Cart</h3>
      <ul class="cart-items"></ul>
    `

    this.productListElement = cartElement.querySelector('.cart-items')

    return cartElement
  }
}