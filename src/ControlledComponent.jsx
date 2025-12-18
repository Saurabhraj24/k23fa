import React, { Component } from "react";

export default class ControlledComponent extends Component {
  constructor(props) {
    super(props);
    this.state = {
      firstname: "",
      lastname: "",
      review: "",
      course: ""
    };
  }

  changeFirstName = (e) => {
    this.setState({ firstname: e.target.value });
  };

  changeLastName = (e) => {
    this.setState({ lastname: e.target.value });
  };

  changeReview = (e) => {
    this.setState({ review: e.target.value });
  };

  changeCourse = (e) => {
    this.setState({ course: e.target.value });
  };

  handleSubmit = (e) => {
    e.preventDefault();
    alert("Form Submitted Successfully!");
  };

  render() {
    return (
      <div style={container}>
        <form onSubmit={this.handleSubmit} style={form}>

          <h2 style={title}>Controlled Component Form</h2>

          <label style={label}>
            First Name
            <input
              type="text"
              value={this.state.firstname}
              onChange={this.changeFirstName}
              style={input}
            />
          </label>

          <label style={label}>
            Last Name
            <input
              type="text"
              value={this.state.lastname}
              onChange={this.changeLastName}
              style={input}
            />
          </label>

          <label style={label}>
            Review
            <input
              type="text"
              value={this.state.review}
              onChange={this.changeReview}
              style={input}
            />
          </label>

          <label style={label}>
            Select Course
            <select
              value={this.state.course}
              onChange={this.changeCourse}
              style={select}
            >
              <option value="">-- Choose Course --</option>
              <option value="React">React</option>
              <option value="Node.js">Node.js</option>
              <option value="JavaScript">JavaScript</option>
              <option value="Python">Python</option>
            </select>
          </label>

          <button type="submit" style={button}>
            Submit
          </button>
        </form>

        <div style={output}>
          <h3>Entered Details</h3>
          <p>First Name: {this.state.firstname}</p>
          <p>Last Name: {this.state.lastname}</p>
          <p>Review: {this.state.review}</p>
          <p>Course Selected: {this.state.course}</p>
        </div>
      </div>
    );
  }
}



const container = {
  minHeight: "100vh",
  backgroundColor: "yellow",        
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center",
};

const form = {
  background: "grey",
  padding: "25px",
  borderRadius: "10px",
  boxShadow: "0 4px 10px rgba(0,0,0,0.15)",
  width: "320px",
  display: "flex",
  flexDirection: "column",
};

const title = {
  textAlign: "center",
  marginBottom: "20px",
};

const label = {
  display: "flex",
  flexDirection: "column",
  marginBottom: "15px",
  fontSize: "14px",
  fontWeight: "500"
};

const input = {
  padding: "8px",
  marginTop: "6px",
  borderRadius: "5px",
  border: "1px solid #ccc",
  fontSize: "14px",
};

const select = {
  padding: "8px",
  marginTop: "6px",
  borderRadius: "5px",
  border: "1px solid #ccc",
  fontSize: "14px",
};

const button = {
  background: "orange",
  color: "white",
  border: "none",
  padding: "10px",
  borderRadius: "6px",
  cursor: "pointer",
  marginTop: "10px",
};

const output = {
  background: "aqua",
  marginTop: "20px",
  padding: "15px",
  borderRadius: "10px",
  boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
  width: "320px",
};
