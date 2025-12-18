import React from "react";

class StateClassComp extends React.Component {
  constructor() {
    super();
    this.state = {
      count: 0
    };
  }

  increase = () => {
    this.setState({ count: this.state.count + 1 });
  };

  render() {
    return (
      <div style={{ textAlign: "center", marginTop: "100px" }}>
        <h1>Likes: {this.state.count}</h1>
        <button
          onClick={this.increase}
          style={{
            backgroundColor: "skyblue",
            padding: "10px 20px",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          Like
        </button>
      </div>
    );
  }
}

export default StateClassComp;
