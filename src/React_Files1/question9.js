import React from "react";
// Functional Component to display a list of temples
function TempleList() {
// Array of temple objects with id, name, location, and deities
  const temples = [
    {
      id: 1,
      name: "Meenakshi Amman Temple",
      location: "Madurai, Tamil Nadu",
      deities: ["Meenakshi", "Sundareshwar"],
    }, 
    {
      id: 2,
      name: "Sri Venkateswara Temple",
      location: "Tirupati, Andhra Pradesh",
      deities: ["Venkateswara", "Lakshmi"],
    }, 
    {
      id: 3,
      name: "Jagannath Temple",
      location: "Puri, Odisha",
      deities: ["Jagannath", "Balabhadra", "Subhadra"],
    },
  ];

  return (
    <div className="container mt-4 text-start">
      <h4 className="text-center">🛕 Famous Temples in India</h4>
{/* Table to display temple details */}
      <table className="table table-bordered table-sm w-50 mx-auto mt-4 p-3 ">
        <thead>
          <tr>
            <th>ID</th>
            <th>Temple Name</th>
            <th>Location</th>
            <th>Deities</th>
          </tr>
        </thead>
        <tbody>
 {/* Loop through temples array and display each temple (nested one) */}
          {temples.map((temple) => (
            <tr key={temple.id}>
              <td>{temple.id}</td>
              <td>{temple.name}</td>
              <td>{temple.location}</td>
              <td>
                <ul>
{/* List of deities for each temple (nested one) */}
                  {temple.deities.map((deity, index) => (
                    <li key={index}>{deity}</li>
                  ))}
                </ul>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
export default TempleList;
