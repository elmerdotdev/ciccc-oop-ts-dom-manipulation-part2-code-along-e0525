import { Component } from "../common/Component.js";

export class Contact extends Component {
  submit(e) {
    e.preventDefault()
    console.log("Form submitted!")
  }

  render() {
    const contact = document.createElement('section')
    contact.id = "contact"
    contact.innerHTML = `
      <h2>Contact ${this.props.firstname} ${this.props.lastname}</h2>
      <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Provident alias nesciunt aliquam rem sunt inventore culpa, repellat officiis error reiciendis?</p>
    `
    
    const form = document.createElement('form')
    form.addEventListener('submit', (e) => this.submit(e))
    form.innerHTML = `
      <label>
        <span>Email</span>
        <input type="email" name="email" />
      </label>
      <button type="submit">Send</button>
    `

    contact.appendChild(form)

    return contact
 }
}