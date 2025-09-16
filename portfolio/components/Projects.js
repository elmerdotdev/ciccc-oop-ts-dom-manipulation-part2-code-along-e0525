import { Component } from "../common/Component.js";

export class Projects extends Component {
  render() {
    const projects = document.createElement('section')
    projects.id = "projects"
    projects.innerHTML = `
      <h2>Projects</h2>
      <ul>
        <li>
          <h3>Project 1</h3>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Accusantium in assumenda tempora architecto placeat libero voluptatibus molestias excepturi necessitatibus neque?</p>
        </li>
        <li>
          <h3>Project 2</h3>
          <p>Enim nihil atque perferendis, esse vitae debitis commodi sint nostrum illum ducimus nam labore similique distinctio veniam rem ipsam beatae.</p>
        </li>
        <li>
          <h3>Project 3</h3>
          <p>Obcaecati suscipit architecto natus blanditiis iste sunt delectus, voluptatem est illum fuga ex? Consequatur voluptatum nisi, culpa pariatur minus nihil.</p>
        </li>
      </ul>
    `

    return projects
  }
}
