import React, { Component } from 'react';

class MarriageForm extends Component {
  constructor(props) {
    super(props);
 // State holds form input values and submitted data
    this.state = {
      brideName: '',
      groomName: '',
      marriageDate: '',
      venue: '',
      submittedData: null,
    };
  }

  // handleChange updates state when any input field changes
  // e.target.name gives the name of the input, e.target.value gives its value
  handleChange = (e) => {
    const { name, value } = e.target;
// Update the corresponding state property with the new value
    this.setState({
      [name]: value,
    });
  };

// handleSubmit is called when the form is submitted
  handleSubmit = (e) => {

// e.preventDefault() stops the default form submission (which reloads the page)
    e.preventDefault();
// Save the submitted data to state so it can be displayed below the form
    const { brideName, groomName, marriageDate, venue } = this.state;
    this.setState({
      submittedData: {
        brideName,
        groomName,
        marriageDate,
        venue,
      },
    });
  };

  render() {
    const { brideName, groomName, marriageDate, venue, submittedData } = this.state;

    return (
      <div className="container mt-5">
        <div className="row justify-content-center">
          <div className="col-md-8">
            {/* Marriage Form Card */}
            <div className="card mb-4">
              <div className="card-header bg-primary text-white text-center">
                <h2>Marriage Form</h2>
              </div>
              <div className="card-body">
{/* Form for entering marriage details */}
                <form onSubmit={this.handleSubmit}>
                  <div className="form-group mb-3">
                    <label htmlFor="brideName" className="form-label">Bride Name</label>
                    <input
                      type="text"
                      className="form-control"
                      id="brideName"
                      name="brideName"
                      value={brideName}
                      onChange={this.handleChange}
                      required
                    />
                  </div>
                  <div className="form-group mb-3">
                    <label htmlFor="groomName" className="form-label">Groom Name</label>
                    <input
                      type="text"
                      className="form-control"
                      id="groomName"
                      name="groomName"
                      value={groomName}
                      onChange={this.handleChange}
                      required
                    />
                  </div>
                  <div className="form-group mb-3">
                    <label htmlFor="marriageDate" className="form-label">Marriage Date</label>
                    <input
                      type="date"
                      className="form-control"
                      id="marriageDate"
                      name="marriageDate"
                      value={marriageDate}
                      onChange={this.handleChange}
                      required
                    />
                  </div>
                  <div className="form-group mb-3">
                    <label htmlFor="venue" className="form-label">Venue</label>
                    <input
                      type="text"
                      className="form-control"
                      id="venue"
                      name="venue"
                      value={venue}
                      onChange={this.handleChange}
                      required
                    />
                  </div>
{/* Submit button */}
                  <div className="d-grid mt-4">
                    <button type="submit" className="btn btn-primary">
                      Submit
                    </button>
                  </div>
                </form>
              </div>
            </div>

            {/* Marriage Details Card (Conditionally Rendered) */}
            {submittedData && (
              <div className="card">
                <div className="card-header bg-secondary text-white text-center">
                  <h3>Marriage Details</h3>
                </div>
                <div className="card-body">
{/* Table to display submitted marriage details */}
                  <table className="table table-borderless">
                    <tbody>
                      <tr>
                        <th  className="col-4">Bride Name:</th>
                        <td>{submittedData.brideName}</td>
                      </tr>
                      <tr>
                        <th>Groom Name:</th>
                        <td>{submittedData.groomName}</td>
                      </tr>
                      <tr>
                        <th >Date:</th>
                        <td>{submittedData.marriageDate}</td>
                      </tr>
                      <tr>
                        <th >Venue:</th>
                        <td>{submittedData.venue}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }
}

export default MarriageForm;
