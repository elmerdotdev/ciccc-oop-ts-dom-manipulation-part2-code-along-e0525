import { Component } from "../common/Component.js";

export class About extends Component {
  render() {
    const about = document.createElement('section')
    about.id = "about"
    about.innerHTML = `
      <h2>About Me</h2>
      <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Iste, quas distinctio. Odio tenetur voluptates consequatur aspernatur, suscipit provident nemo necessitatibus illum iure quae optio consectetur neque pariatur ducimus natus tempora.</p>
      <p>Odit voluptas, incidunt repellendus iure, voluptate laborum non ut dolorum impedit recusandae aut inventore quod similique numquam delectus laudantium repudiandae beatae possimus veniam! Officiis velit tempora ut, officia deserunt maiores.</p>
    `

    return about
  }
}