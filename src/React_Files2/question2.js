import React, { Component } from 'react';

/**
 * Functional Component to display a list of television models.
 * It receives the list of models as a prop.
 */
function TelevisionList(props) {
// Check if there are any models to display
  const hasModels = props.models && props.models.length > 0;

  return (
    <div className="mt-3">
      <h2 className="mb-3 fw-bold">Available Television Models</h2>
      {hasModels ? (
// If models exist, display them in a list
        <ul className="ps-3 text-start">
          {props.models.map((model, index) => (
            <li key={index}>{model}</li>
          ))}
        </ul>
      ) : (
// If no models, show a message
        <p className="text-muted fst-italic">No television models added yet.</p>
      )}
    </div>
  );
}

/**
 * Class Component to manage the state of the television models.
 * This component handles user input and updates the state.
 */
class TelevisionManager extends Component {
  constructor(props) {
    super(props);
// State holds the list of television models and the new model input value
    this.state = {
      televisionModels: ['LG', 'Samsung', 'Bravia'],
      newModel: ''
    };
  }

// Update newModel in state as user types in the input field
  handleInputChange = (event) => {
    this.setState({ newModel: event.target.value });
  };

// Add new model to the list if input is not empty
  handleAddModel = () => {
    const { newModel, televisionModels } = this.state;
    
    if (newModel.trim() !== '') {
      this.setState({
        televisionModels: [...televisionModels, newModel.trim()],
        newModel: ''
      });
    }
  };

  render() {
    return (
      <div className="container d-flex justify-content-center mt-5">
        <div className="col-12 col-md-6 col-lg-5 d-flex flex-column align-items-start">
          <h1 className="mb-4 fw-bold text-center">Television Manager</h1>
          
          <div className="input-group mb-4">
            <input
              type="text"
              value={this.state.newModel}
              onChange={this.handleInputChange}
              className="form-control"
              placeholder="Enter television model"
            />
            <button
              className="btn btn-outline-dark"
              onClick={this.handleAddModel}
            >
              Add
            </button>
          </div>
          
{/* Models displayed exactly below heading */}
          <TelevisionList models={this.state.televisionModels} />
        </div>
      </div>
    );
  }
}

export default TelevisionManager;