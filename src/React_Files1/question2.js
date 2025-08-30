import React, { Component } from "react";

// class component called Car
class Car extends Component {

// render() method is mandatory in class component bcoz it is the only function that returns the UI
  render() {
    
//using props values by destructuring 
    const { brand, model, color, year } = this.props;

    return (
      <div >
        <h2>Car Details:</h2>
        <p><b>Brand:</b> {brand}</p>
        <p><b>Model:</b> {model}</p>
        <p><b>Color:</b> {color}</p>
        <p><b>Year:</b> {year}</p>
      </div>
    );
  }
}

// Exporting Car component so it can be used in App.js
export default Car;

