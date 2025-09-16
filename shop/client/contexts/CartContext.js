export class CartContext {
  constructor() {
    this.cart = [] // product cart array
    this.listeners = [] // array of methods
  }

  getCart() {
    return this.cart
  }

  addProduct(item) {
    const found = this.cart.find(product => product.id === item.id)
    if (!found) {
      this.cart.push({
        ...item,
        quantity: 1
      })
    } else {
      this.cart = this.cart.map(product => product.id === item.id
        ? {
            ...product,
            quantity: product.quantity + 1
          }
        : product)
    }

    this.notifyListeners() // notify all listeners
  }

  subscribe(listener) { // listener is a method
    this.listeners.push(listener)
  }

  notifyListeners() {
    this.listeners.forEach(listener => listener(this.cart))
  }
}