src/
   ├─ RegistrationForm.js
   ├─ index.js
   ├─ App.js       
   └─ index.css
npx create-react-app program5
cd program5
npm start

RegistrationForm.js
import React from "react";

class RegistrationForm extends React.Component {
  state = { name: "", email: "", password: "", errors: {} };

  validate = () => {
    const e = {};
    if (!this.state.name || this.state.name.length < 3) e.name = "Invalid name";
    if (!/\S+@\S+\.\S+/.test(this.state.email)) e.email = "Invalid email";
    if (this.state.password.length < 8) e.password = "Invalid password";
    this.setState({ errors: e });
    return !Object.keys(e).length;
  };

  handleChange = e => this.setState({ [e.target.name]: e.target.value });

  handleSubmit = e => {
    e.preventDefault();
    if (this.validate())
      this.setState({ name: "", email: "", password: "", errors: {} });
  };

  render() {
    const { name, email, password, errors } = this.state;
    return (
      <form onSubmit={this.handleSubmit}>
        <input name="name" value={name} onChange={this.handleChange} placeholder="Name" />
        <div>{errors.name}</div>

        <input name="email" value={email} onChange={this.handleChange} placeholder="Email" />
        <div>{errors.email}</div>

        <input name="password" type="password"
               value={password} onChange={this.handleChange} placeholder="Password" />
        <div>{errors.password}</div>

        <button>Register</button>
      </form>
    );
  }
}



index.js
export default RegistrationForm;


import React from "react";
import ReactDOM from "react-dom/client";
import RegistrationForm from "./RegistrationForm";

ReactDOM.createRoot(document.getElementById("root"))
  .render(<RegistrationForm />);
