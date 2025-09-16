import { Component } from "../common/Component.js";
import { Header } from "./Header.js";
import { Footer } from "./Footer.js";
import { About } from "./About.js";
import { Projects } from './Projects.js';
import { Experience } from "./Experience.js";
import { Contact } from "./Contact.js";

export class App extends Component {
  render() {
    const appContainer = document.createElement('div')
    appContainer.classList.add("container")
    appContainer.innerHTML = `
      <div class="header"></div>
      <main>
        <h1 id="welcome">My Portfolio</h1>
      </main>
      <div class="footer"></div>
    `

    // Create instances and append to DOM
    const header = new Header({
        title: "PORTFOLIO"
      }).render()
    appContainer.querySelector('.header').appendChild(header)

    const about = new About().render()
    appContainer.querySelector('main').appendChild(about)

    const projects = new Projects().render()
    appContainer.querySelector('main').appendChild(projects)

    const experience = new Experience().render()
    appContainer.querySelector('main').appendChild(experience)

    const contact = new Contact({
        firstname: "John",
        lastname: "Smith"
      }).render()
    appContainer.querySelector('main').appendChild(contact)

    const footer = new Footer().render()
    appContainer.querySelector('.footer').appendChild(footer)

    return appContainer
  }
}