import { Component } from "../common/Component.js";
import { Navigation } from "./Navigation.js";

export class Footer extends Component {
  render() {
    const footer = document.createElement('footer')
    footer.innerHTML = `
      <div class="footer-menu"></div>
      <p>Copyright 2025. All rights reserved.</p>
    `

    const navigation = new Navigation().render()
    footer.querySelector(".footer-menu").appendChild(navigation)

    return footer
  }
}