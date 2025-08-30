import React, { Component } from "react";
// Class Component for Accessories Form
class AccessoriesForm extends Component {
  constructor(props) {
    super(props);
// State holds all form input values and an array for submitted data
    this.state = {
      accessoryName: "",
      description: "",
      category: "",
      brand: "",
      available: false,
      warranty: "",
      submittedData: [] // store multiple form submissions
    };
  }

// handleChange updates state when any input field changes
// Handles both checkbox and other input types
  handleChange = (event) => {
    const { name, value, type, checked } = event.target;
// For checkbox, use checked value; for others, use value
    this.setState({
      [name]: type === "checkbox" ? checked : value
    });
  };

// handleSubmit is called when the form is submitted
  handleSubmit = (event) => {
// e.preventDefault() stops the default form submission (which reloads the page)
    event.preventDefault();

// Prepare new entry from current state values
    const newEntry = {
      accessoryName: this.state.accessoryName,
      description: this.state.description,
      category: this.state.category,
      brand: this.state.brand,
      available: this.state.available ? "Yes" : "No",
      warranty: this.state.warranty
    };

// Add new entry to submittedData and reset form fields
    this.setState((prevState) => ({
      submittedData: [...prevState.submittedData, newEntry], // push new entry
      accessoryName: "",
      description: "",
      category: "",
      brand: "",
      available: false,
      warranty: ""
    }));
  };

  render() {
// Brand options based on selected category
    const brandOptions = {
      Electronics: ["Samsung", "Sony", "LG"],
      Fashion: ["Nike", "Adidas", "Puma"],
      Furniture: ["Ikea", "Godrej", "Urban Ladder"]
    };

    return (
        <div className="container my-5 text-start">
      <div className="card shadow-sm mx-auto p-4" style={{ maxWidth: '800px' }}>
        <h2 className="text-start mb-4">Accessories Form</h2>
{/* Form for entering accessory details */}
        <form onSubmit={this.handleSubmit}>
{/* Accessory Name */}
          <div className="mb-3 text-start">
            <label className="form-label">Accessory Name</label>
            <input
              type="text"
              className="form-control"
              name="accessoryName"
              value={this.state.accessoryName}
              onChange={this.handleChange}
              required
            />
          </div>

{/* Description */}
          <div className="mb-3 text-start">
            <label className="form-label">Description</label>
            <textarea
              className="form-control"
              name="description"
              value={this.state.description}
              onChange={this.handleChange}
              required
            ></textarea>
          </div>

{/* Category */}
          <div className="mb-3 text-start">
            <label className="form-label">Category</label>
            <select
              className="form-select"
              name="category"
              value={this.state.category}
              onChange={this.handleChange}
              required
            >
              <option value="">Select Category</option>
              <option value="Electronics">Electronics</option>
              <option value="Fashion">Fashion</option>
              <option value="Furniture">Furniture</option>
            </select>
          </div>

{/* Brand (shows radio buttons based on selected category) */}
          <div className="mb-3 text-start">
            <label className="form-label d-block">Brand</label>
            {this.state.category &&
              brandOptions[this.state.category].map((brand, index) => (
                <div className="form-check" key={index}>
                  <input
                    className="form-check-input"
                    type="radio"
                    name="brand"
                    value={brand}
                    checked={this.state.brand === brand}
                    onChange={this.handleChange}
                    required
                  />
                  <label className="form-check-label">{brand}</label>
                </div>
              ))}
          </div>

{/* Available checkbox*/}
          <div className="mb-3 text-start form-check">
            <input
              className="form-check-input"
              type="checkbox"
              name="available"
              checked={this.state.available}
              onChange={this.handleChange}
            />
            <label className="form-check-label">Available in Stock</label>
          </div>

{/* Warranty input */}
          <div className="mb-3 text-start">
            <label className="form-label">Warranty (in years)</label>
            <input
              type="number"
              className="form-control"
              name="warranty"
              value={this.state.warranty}
              onChange={this.handleChange}
              required
            />
          </div>
{/* Submit button */}
          <button type="submit" className="btn btn-primary">
            Submit
          </button>
        </form>

        {/* Display Submitted Data in Table */}
        {this.state.submittedData.length > 0 && (
          <div className="mt-5">
            <h3 className="text-start">Submitted Accessories</h3>
            <table className="table table-bordered table-striped mt-3">
              <thead className="table-dark">
                <tr>
                  <th>SL.No</th>
                  <th>Accessory Name</th>
                  <th>Description</th>
                  <th>Category</th>
                  <th>Brand</th>
                  <th>Available</th>
                  <th>Warranty</th>
                </tr>
              </thead>
              <tbody>
{/* Loop through submittedData and display each entry */}
                {this.state.submittedData.map((item, index) => (
                  <tr key={index}>
                    <td>{index+1}</td>
                    <td>{item.accessoryName}</td>
                    <td>{item.description}</td>
                    <td>{item.category}</td>
                    <td>{item.brand}</td>
                    <td>{item.available}</td>
                    <td>{item.warranty}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        </div>
      </div>
    );
  }
}

export default AccessoriesForm;