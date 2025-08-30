import React, { Component } from 'react';

// Functional Component to shows the list
const FruitList = ({ fruits }) => {
  return (
    <div className="mt-0">
      <h3 className="mt-2 mb-2">FruitList</h3>
      <ul className="d-inline-block text-start">
{/* Loop through fruits array and display each fruit */}
        {fruits.map((fruit, index) => (
          <li key={index}>{fruit}</li>
        ))}
      </ul>
    </div>
  );
};

// Class Component
class Fruits extends Component {
  constructor(props) {
    super(props);
 // State holds the list of fruits and the new fruit input value
    this.state = {
      fruits: ["Apple", "Banana", "orange"],
      newFruit: ""
    };
  }

// Update newFruit in state when input changes 
  handleInputChange = (e) => {
    this.setState({ newFruit: e.target.value });
  };

 // Add new fruit to the list if input is not empty
  handleAddFruit = () => {
    const { newFruit } = this.state;
    if (newFruit.trim() !== "") {
      this.setState((prev) => ({
        fruits: [...prev.fruits, newFruit.trim()],
        newFruit: ""
      }));
    }
  };

  render() {
    return (
      <div className="container d-flex justify-content-center mt-5">
        <div className="col-12 col-md-6 col-lg-5 d-flex flex-column align-items-start">
          {/* Heading above input */}
          <h2 className="mb-2">Fruits</h2>

          {/* Input + button */}
          <div className="input-group mb-2">
            <input
              type="text"
              value={this.state.newFruit}
              onChange={this.handleInputChange}
              className="form-control"
            />
            <button
              className="btn btn-outline-dark"
              onClick={this.handleAddFruit}
            >
              Add
            </button>
          </div>

{/* FruitList below input */}
          <FruitList fruits={this.state.fruits} />
        </div>
      </div>
    );
  }
}

export default Fruits;
