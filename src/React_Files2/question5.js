import React, { Component, createRef } from "react";
// Controlled Component for Flight Booking
class FlightBookingControlled extends Component {
  constructor(props) {
    super(props);
// State holds all form input values and an array for submitted data
    this.state = {
      passengerName: "",
      email: "",
      gender: "",
      mealPreference: "Veg",
      specialRequest: "",
      submittedData: [], // store multiple submissions as array
    };
  }

// handleChange updates state as user types in the form fields
  handleChange = (e) => {
    const { name, value } = e.target;
 // Update the corresponding property in state
    this.setState({
      ...this.state,
      [name]: value,
    });
  };

// handleSubmit is called when the form is submitted
  handleSubmit = (e) => {
// e.preventDefault() stops the default form submission (which reloads the page)
    e.preventDefault();

// Create new entry from current state values
    const newEntry = {
      passengerName: this.state.passengerName,
      email: this.state.email,
      gender: this.state.gender,
      mealPreference: this.state.mealPreference,
      specialRequest: this.state.specialRequest,
    };

    // Append new entry into submittedData array and reset form fields
    this.setState((prevState) => ({
      ...prevState,
      submittedData: [...prevState.submittedData, newEntry],

      // Reset form fields after submit (optional)
      passengerName: "",
      email: "",
      gender: "",
      mealPreference: "Veg",
      specialRequest: "",
    }));
  };

  render() {
    return (
      <div className="container mt-5 text-start ">
        <h3 className="mb-4">Controlled Flight Booking Form</h3>
 {/* Controlled form: all values come from state */}
        <form onSubmit={this.handleSubmit}>
{/* Passenger Name */}
          <div className="mb-3">
            <label className="form-label">Passenger Name</label>
            <input
              type="text"
              className="form-control"
              name="passengerName"
              value={this.state.passengerName}
              onChange={this.handleChange}
              required
            />
          </div>

{/* Email */}
          <div className="mb-3">
            <label className="form-label">Email</label>
            <input
              type="email"
              className="form-control"
              name="email"
              value={this.state.email}
              onChange={this.handleChange}
              required
            />
          </div>

{/* Gender */}
          <div className="mb-3">
            <label className="form-label">Gender</label>
            <div>
              <div className="form-check form-check-inline">
                <input
                  type="radio"
                  className="form-check-input"
                  name="gender"
                  value="Male"
                  checked={this.state.gender === "Male"}
                  onChange={this.handleChange}
                />
                <label className="form-check-label">Male</label>
              </div>
              <div className="form-check form-check-inline">
                <input
                  type="radio"
                  className="form-check-input"
                  name="gender"
                  value="Female"
                  checked={this.state.gender === "Female"}
                  onChange={this.handleChange}
                />
                <label className="form-check-label">Female</label>
              </div>
            </div>
          </div>

{/* Meal Preference */}
          <div className="mb-3">
            <label className="form-label">Meal Preference</label>
            <select
              className="form-select"
              name="mealPreference"
              value={this.state.mealPreference}
              onChange={this.handleChange}
            >
              <option value="Veg">Veg</option>
              <option value="Non-Veg">Non-Veg</option>
            </select>
          </div>

{/* Special Request */}
          <div className="mb-3">
            <label className="form-label">Special Request</label>
            <textarea
              className="form-control"
              name="specialRequest"
              value={this.state.specialRequest}
              onChange={this.handleChange}
            />
          </div>
{/* Submit button */}
          <button type="submit" className="btn btn-primary">
            Submit
          </button>
        </form>

{/* Submitted Data Table */}
        {this.state.submittedData.length > 0 && (
          <div className="mt-4">
            <table className="table table-bordered">
              <thead className="table-light">
                <tr>
                  <th>SL.No</th>
                  <th>Passenger Name</th>
                  <th>Email</th>
                  <th>Gender</th>
                  <th>Meal Preference</th>
                  <th>Special Request</th>
                </tr>
              </thead>
              <tbody>
 {/* Loop through submittedData and display each entry */}
                {this.state.submittedData.map((entry, index) => (
                  <tr key={index}>
                    <td>{index + 1}</td>
                    <td>{entry.passengerName}</td>
                    <td>{entry.email}</td>
                    <td>{entry.gender}</td>
                    <td>{entry.mealPreference}</td>
                    <td>{entry.specialRequest}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    );
  }
}


// Uncontrolled Component for Flight Booking (uses refs)
class FlightBookingUncontrolled extends Component {
  constructor(props) {
    super(props);

    // Create refs for each input field
    this.flightNumberRef = createRef();
    this.sourceRef = createRef();
    this.destinationRef = createRef();
    this.dateRef = createRef();
    this.termsRef = createRef();

    this.state = {
      bookings: [], // store multiple submissions
    };
  }
// handleSubmit reads values directly from refs (uncontrolled)
  handleSubmit = (e) => {
//e.preventDefault() stops the default form submission (which reloads the page)
    e.preventDefault();
 // Create new booking from ref values
    const newBooking = {
      flightNumber: this.flightNumberRef.current.value,
      source: this.sourceRef.current.value,
      destination: this.destinationRef.current.value,
      travelDate: this.dateRef.current.value,
      termsAccepted: this.termsRef.current.checked,
    };

    // Use spread operator to keep old bookings and add new one
    this.setState((prevState) => ({
      bookings: [...prevState.bookings, newBooking],
    }));

    // clear fields after submit
    this.flightNumberRef.current.value = "";
    this.sourceRef.current.value = "";
    this.destinationRef.current.value = "";
    this.dateRef.current.value = "";
    this.termsRef.current.checked = false;
  };

  render() {
    return (
      <div className="container mt-5 text-start">
        <h3 className="mb-4">Uncontrolled Flight Booking Form</h3>
{/* Uncontrolled form: values are accessed via refs */}
        <form onSubmit={this.handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Flight Number</label>
            <input type="text" className="form-control" ref={this.flightNumberRef} />
          </div>
          <div className="mb-3">
            <label className="form-label">Source</label>
            <input type="text" className="form-control" ref={this.sourceRef} />
          </div>
          <div className="mb-3">
            <label className="form-label">Destination</label>
            <input type="text" className="form-control" ref={this.destinationRef} />
          </div>
          <div className="mb-3">
            <label className="form-label">Travel Date</label>
            <input type="date" className="form-control" ref={this.dateRef} />
          </div>
          <div className="form-check mb-3">
            <input type="checkbox" className="form-check-input" ref={this.termsRef} />
            <label className="form-check-label">Terms Accepted</label>
          </div>
{/* Submit button */}
          <button type="submit" className="btn btn-primary">Submit</button>
        </form>

{/* To Display all bookings */}
        {this.state.bookings.length > 0 && (
          <div className="mt-4">
            <h5>All Flight Bookings</h5>
{/* Loop through bookings and display each booking */}
            {this.state.bookings.map((booking, index) => (
              <div className="card mt-3" key={index}>
                <div className="card-body">
                  <h6 className="card-title">Booking {index + 1}</h6>
                  <p><strong>Flight Number:</strong> {booking.flightNumber}</p>
                  <p><strong>Source:</strong> {booking.source}</p>
                  <p><strong>Destination:</strong> {booking.destination}</p>
                  <p><strong>Travel Date:</strong> {booking.travelDate}</p>
                  <p><strong>Terms Accepted:</strong> {booking.termsAccepted ? "Yes" : "No"}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }
}


// Main component to show both forms
const Main = () => {
  return (
    <div >
        <FlightBookingControlled/>
        <FlightBookingUncontrolled />
    </div>
  );
};

export default Main;