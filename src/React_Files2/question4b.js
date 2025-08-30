import React, { useState } from 'react';

// Functional Component for managing baking items
const BakingItemManager = () => {
// State for the current item being entered in the form
  const [item, setItem] = useState({
    itemName: '',
    quantity: '',
    ingredients: '',
    bakingTime: '',
    category: 'Cake',
  });
// State for the list of all submitted baking items
  const [bakingItems, setBakingItems] = useState([]);

// handleChange updates the item state as user types in the form fields
  const handleChange = (e) => {
    const { name, value } = e.target;
// Update the corresponding property in item state
    setItem({ ...item, [name]: value });
  };

// handleSubmit is called when the form is submitted
// e.preventDefault() stops the default form submission (which reloads the page)
  const handleSubmit = (e) => {
    e.preventDefault();
// Only add item if all required fields are filled
    if (item.itemName && item.quantity && item.ingredients && item.bakingTime) {
      setBakingItems([...bakingItems, item]);
// Reset form fields after submission
      setItem({
        itemName: '',
        quantity: '',
        ingredients: '',
        bakingTime: '',
        category: 'Cake',
      });
    }
  };

  return (
    <div className="container my-5 text-start">
      <div className="card shadow-sm mx-auto p-4" style={{ maxWidth: '800px' }}>
        <h4 className="card-title text-start mb-4">
          🍰 Baking Items Manager
        </h4>
{/* Form for entering baking item details */}
        <form onSubmit={handleSubmit}>
{/* Item Name - text-start applied */}
          <div className="mb-3 text-start">
            <label htmlFor="itemName" className="form-label">Item Name</label>
            <input
              type="text"
              className="form-control"
              id="itemName"
              name="itemName"
              value={item.itemName}
              onChange={handleChange}
              required
            />
          </div>

{/* Quantity - text-start applied */}
          <div className="mb-3 text-start">
            <label htmlFor="quantity" className="form-label">Quantity</label>
            <input
              type="number"
              className="form-control"
              id="quantity"
              name="quantity"
              value={item.quantity}
              onChange={handleChange}
              required
            />
          </div>

{/* Ingredients - text-start applied */}
          <div className="mb-3 text-start">
            <label htmlFor="ingredients" className="form-label">Ingredients</label>
            <textarea
              className="form-control"
              id="ingredients"
              name="ingredients"
              value={item.ingredients}
              onChange={handleChange}
              rows="3"
              required
            ></textarea>
          </div>

{/* Baking Time - text-start applied */}
          <div className="mb-3 text-start">
            <label htmlFor="bakingTime" className="form-label">Baking Time (mins)</label>
            <input
              type="number"
              className="form-control"
              id="bakingTime"
              name="bakingTime"
              value={item.bakingTime}
              onChange={handleChange}
              required
            />
          </div>

{/* Category - text-start applied */}
          <div className="mb-4 text-start">
            <label htmlFor="category" className="form-label">Category</label>
            <select
              className="form-select"
              id="category"
              name="category"
              value={item.category}
              onChange={handleChange}
            >
              <option value="Cake">Cake</option>
              <option value="Bread">Bread</option>
              <option value="Pastry">Pastry</option>
            </select>
          </div>
{/* Submit button */}
          <button type="submit" className="btn btn-success w-40 text-start">Add Baking Item</button>
        </form>
    

{/* Submitted items list */}
      {bakingItems.length > 0 && (
        <div className="mt-5" style={{ maxWidth: '1000px' }}>
          <h4 className="text-start mb-3">Submitted Baking Items</h4>
          <div className="table-responsive">
            <table className="table table-bordered table-striped text-center">
              <thead className="table-dark">
                <tr>
                  <th>SL.No</th>
                  <th>Item Name</th>
                  <th>Quantity</th>
                  <th>Ingredients</th>
                  <th>Baking Time</th>
                  <th>Category</th>
                </tr>
              </thead>
              <tbody>
{/* Loop through bakingItems and display each entry */}
                {bakingItems.map((bItem, index) => (
                  <tr key={index}>
                    <td>{index + 1}</td>
                    <td>{bItem.itemName}</td>
                    <td>{bItem.quantity}</td>
                    <td>{bItem.ingredients}</td>
                    <td>{bItem.bakingTime} mins</td>
                    <td>{bItem.category}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
      </div>
    </div>
  );
};

export default BakingItemManager;