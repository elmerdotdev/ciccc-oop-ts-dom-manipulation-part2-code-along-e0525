import { Component } from "../common/Component.js";
import { Navigation } from "./Navigation.js";

export class Header extends Component {
  render() {
    const header = document.createElement('header')
    header.innerHTML = `
      <div class="logo">${this.props.title}</div>
    `

    // Create instance of navigation and append to header
    const navigation = new Navigation().render()
    header.appendChild(navigation)

    return header
  }
}