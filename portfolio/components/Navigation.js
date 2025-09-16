import { Component } from "../common/Component.js";

export class Navigation extends Component {
  render() {
    const nav = document.createElement('nav')
    nav.innerHTML = `
      <menu>
        <li>
          <a href="#welcome">Home</a>
        </li>
        <li>
          <a href="#about">About Me</a>
        </li>
        <li>
          <a href="#projects">Projects</a>
        </li>
        <li>
          <a href="#experience">Experience</a>
        </li>
        <li>
          <a href="#contact">Contact Me</a>
        </li>
      </menu>
    `

    return nav
  }
}