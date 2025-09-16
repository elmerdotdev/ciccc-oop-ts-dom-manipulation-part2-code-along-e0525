export class Component {
  constructor(props = {}) {
    this.props = props
    this.element = null
  }

  // Fallback when a component does not have a render() method
  render() {
    throw new Error("Component needs to have a render method!")
  }

  // Load app into root element
  mount(container) {
    console.log("Mounting component...")
    this.element = this.render()
    container.appendChild(this.element)
  }
}