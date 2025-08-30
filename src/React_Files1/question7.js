import React from "react";

// Child Component
const Juice = ({ id, name, price }) => {
  return (
    <tr>
      <td>{id}</td>
      <td>{name}</td>
      <td>₹{price}</td>
    </tr>
  );
};

// Parent Component
const JuiceList = () => {
// Array of juice objects with id, name, and price
  const juices = [
    { id: 1, name: "Orange Juice", price: 80 },
    { id: 2, name: "Apple Juice", price: 100 },
    { id: 3, name: "Mango Juice", price: 120 },
  ];

  return (
    <div className="container">
      <h4 className="mb-2">🥤 Juice Menu</h4>
{/* Table to display juice details */}
      <table class="table table-bordered table-sm w-50 mx-auto">
        <thead >
          <tr>
            <th>ID</th>
            <th>Juice Name</th>
            <th>Price</th>
          </tr>
        </thead>
        <tbody>
{/* Loop through juices array and render Juice component for each juice object*/}
          {juices.map((juice) => (
            <Juice key={juice.id} id={juice.id} name={juice.name} price={juice.price} />
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default JuiceList;
