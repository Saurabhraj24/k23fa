import React, { Component } from "react";

export default class FormValidation extends Component {
  constructor(props) {
    super(props);

    this.state = {
      firstname: "",
      lastname: "",
      email: "",
      errors: {}
    };
  }

  handleChange = (e) => {
    this.setState({
      [e.target.name]: e.target.value
    });
  };

  handleSubmit = (e) => {
    e.preventDefault();

    let errors = {};
    let valid = true;

    if (this.state.firstname === "") {
      errors.firstname = "First name is required";
      valid = false;
    }
    
    

    if (this.state.lastname === "") {
      errors.lastname = "Last name is required";
      valid = false;
    }

    if (this.state.email === "") {
      errors.email = "Email is required";
      valid = false;
    } 
    else if (!/\S+@\S+\.\S+/.test(this.state.email)) {
      errors.email = "Invalid email format";
      valid = false;
    }

    this.setState({ errors });

    if (valid) {
      alert("Form Submitted Successfully!");
      this.setState({
        firstname: "",
        lastname: "",
        email: "",
        errors: {}
      });
    }
  };

  render() {
    const { errors } = this.state;

    return (
      <div>
        <h2>React Form Validation</h2>

        <form onSubmit={this.handleSubmit}>
          
          {/* First Name */}
          <label>First Name</label><br />
          <input
            type="text"
            name="firstname"
            value={this.state.firstname}
            onChange={this.handleChange}
          />
          <br/>
          <span style={errorStyle}>{errors.firstname}</span>
          <br /><br />

          {/* Last Name */}
          <label>Last Name</label><br />
          <input
            type="text"
            name="lastname"
            value={this.state.lastname}
            onChange={this.handleChange}
          />
          <br/>
          <span style={errorStyle}>{errors.lastname}</span>
          <br /><br />

          {/* Email */}
          <label>Email</label><br />
          <input
            type="text"
            name="email"
            value={this.state.email}
            onChange={this.handleChange}
          />
          <br/>
          <span style={errorStyle}>{errors.email}</span>
          <br /><br />

          <button type="submit">Submit</button>

        </form>
      </div>
    );
  }
}

const errorStyle = {
  color: "red",
  fontSize: "12px",
};

