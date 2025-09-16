import { Component } from "../common/Component.js";

export class Experience extends Component {
  render() {
    const experience = document.createElement('section')
    experience.id = "experience"
    experience.innerHTML = `
      <h2>Experience</h2>
      <ul>
        <li>
          <h3>Experience 1</h3>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Accusantium in assumenda tempora architecto placeat libero voluptatibus molestias excepturi necessitatibus neque?</p>
        </li>
        <li>
          <h3>Experience 2</h3>
          <p>Enim nihil atque perferendis, esse vitae debitis commodi sint nostrum illum ducimus nam labore similique distinctio veniam rem ipsam beatae.</p>
        </li>
      </ul>
    `

    return experience
  }
}
