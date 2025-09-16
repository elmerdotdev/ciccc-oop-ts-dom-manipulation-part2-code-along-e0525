import { Component } from "../common/Component.js";

export class ProductListItem extends Component {
  constructor(props) {
    super(props)
  }

  handleAddToCart() {
    this.props.cartContext.addProduct(this.props.product)
  }

  render() {
    const item = document.createElement('li')
    item.innerHTML = `
      <span>${this.props.product.id}: ${this.props.product.name} - ${this.props.product.price}</span>
      <button class="add-to-cart-btn">Add to Cart</button>
    `

    item.querySelector('.add-to-cart-btn').addEventListener('click', () => this.handleAddToCart())

    return item
  }
}