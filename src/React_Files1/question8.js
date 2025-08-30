import React, { Component } from "react";

// Child Component
class MenuItem extends Component {
  render() {
// using props values by destructuring
    const { name, price, category, available } = this.props;
    return (
      <div >
        <ul className="d-inline-block text-start">
       <li> {name} Price: ₹{price}  ({category}),  {available} </li>
       </ul>        
      </div>
    );
  }
}

// Parent Component to show restaurant details and menu
class Restaurant extends Component {
  render() {
    return (
      <div >
{/* Restaurant name and details */}
        <h1>Restaurant Name: Spice Hub</h1>
        <p><strong>Location:</strong> Block B, First Floor</p>
        <p><strong>Open Hours:</strong> 10:00 AM – 10:00 PM</p>
        <h2> Resturant Menu:</h2>

        {/* Child Components */}
        <MenuItem name="Pizza" price={250} category="Main Course" available="Available" />
        <MenuItem name="Burger" price={150} category="Fast Food" available="Available" />
        <MenuItem name="Pasta" price={200} category="Italian" available="Not Available" />
        <MenuItem name="Ice Cream" price={80} category="Dessert" available="Available" />
      </div>
    );
  }
}

export default Restaurant;
