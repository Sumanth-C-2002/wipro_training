import React, { Component } from 'react';

// Class Component for Movie Form
class MovieForm extends Component {
  constructor(props) {
    super(props);
// Log when constructor runs
    console.log("constructor executed");
// State holds all form fields and the list of added movies
    this.state = {
      movies: [],
      movieTitle: '',
      director: '',
      releaseYear: '',
      genre: 'Action',
      rating: '',
      description: '',
      streamingPlatforms: {
        Netflix: false,
        AmazonPrime: false,
        disneyPlus: false,
        others: false,
      }
    };
  }
// React lifecycle method: runs before every render, rarely used for state sync
  static getDerivedStateFromProps(props, state) {
    console.log("static getDerivedStateFromProps executed");
    return null;
  }
// React lifecycle method: runs after component mounts
  componentDidMount() {
    console.log("componentDidMount executed");
    // You could fetch data here if needed
  }
 // React lifecycle method: decides if component should re-render
  shouldComponentUpdate(nextProps, nextState) {
    console.log("shouldComponentUpdate executed");
    // This method is useful for performance optimization.
    // For this example, we always return true.
    return true;
  }
// React lifecycle method: runs before DOM updates, can capture info from DOM
  getSnapshotBeforeUpdate(prevProps, prevState) {
    console.log("getSnapshotBeforeUpdate executed");
    // This method is called right before the DOM is updated.
    // It's useful for capturing information from the DOM.
    return null;
  }
// React lifecycle method: runs after DOM updates
  componentDidUpdate(prevProps, prevState, snapshot) {
    console.log("componentDidUpdate executed");
  }
// React lifecycle method: runs before component is removed from DOM
  componentWillUnmount() {
    console.log("componentWillUnmount executed");
  }
// handleInputChange updates state as user types or checks a box
  handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
// For checkboxes, update streamingPlatforms object
    if (type === 'checkbox') {
      this.setState(prevState => ({
        streamingPlatforms: {
          ...prevState.streamingPlatforms,
          [name]: checked,
        }
      }));
    } else {
 // For other inputs, update the corresponding state property
      this.setState({ [name]: value });
    }
  }
// handleSubmit is called when the form is submitted
  handleSubmit = (e) => {
// e.preventDefault() stops the default form submission (which reloads the page)
    e.preventDefault();
    const { movieTitle, director, releaseYear, genre, rating, description, streamingPlatforms } = this.state;
// Prepare new movie object from form values
    const newMovie = {
      title: movieTitle,
      director,
      releaseYear,
      genre,
      rating,
      description,
// Only include platforms that are checked
      streamingPlatforms: Object.keys(streamingPlatforms).filter(key => streamingPlatforms[key])
    };
// Add new movie to movies array and reset form fields
    this.setState(prevState => ({
      movies: [...prevState.movies, newMovie],
      // Reset form fields
      movieTitle: '',
      director: '',
      releaseYear: '',
      genre: 'Action',
      rating: '',
      description: '',
      streamingPlatforms: {
        Netflix: false,
        AmazonPrime: false,
        disneyPlus: false,
        others: false,
      }
    }));
  }

  render() {
// Log when render runs
    console.log("render executed");
    const { movieTitle, director, releaseYear, genre, rating, description, streamingPlatforms, movies } = this.state;

    return (
      <div className="container mt-5 text-start">
        <div className="card mb-4">
          <div className="card-body">
            <h5 className="card-title">Add Movie</h5>
{/* Movie form */}
            <form onSubmit={this.handleSubmit}>
 {/* Movie Title */}
              <div className="mb-3">
                <label htmlFor="movieTitle" className="form-label">Movie Title</label>
                <input
                  type="text"
                  className="form-control"
                  id="movieTitle"
                  name="movieTitle"
                  value={movieTitle}
                  onChange={this.handleInputChange}
                  required
                />
              </div>
{/* Director */}
              <div className="mb-3">
                <label htmlFor="director" className="form-label">Director</label>
                <input
                  type="text"
                  className="form-control"
                  id="director"
                  name="director"
                  value={director}
                  onChange={this.handleInputChange}
                  required
                />
              </div>
 {/* Release Year */}
              <div className="mb-3">
                <label htmlFor="releaseYear" className="form-label">Release Year</label>
                <input
                  type="number"
                  className="form-control"
                  id="releaseYear"
                  name="releaseYear"
                  value={releaseYear}
                  onChange={this.handleInputChange}
                  required
                />
              </div>
{/* Genre */}
              <div className="mb-3">
                <label htmlFor="genre" className="form-label">Genre</label>
                <select
                  className="form-select"
                  id="genre"
                  name="genre"
                  value={genre}
                  onChange={this.handleInputChange}
                >
                  <option value="Action">Action</option>
                  <option value="Comedy">Comedy</option>
                  <option value="Drama">Drama</option>
                  <option value="Sci-Fi">Sci-Fi</option>
                  <option value="Horror">Horror</option>
                </select>
              </div>
{/* Rating */}
              <div className="mb-3">
                <label className="form-label d-block">Rating</label>
                {[1, 2, 3, 4, 5].map(r => (
                  <div className="form-check form-check-inline" key={r}>
                    <input
                      className="form-check-input"
                      type="radio"
                      name="rating"
                      id={`rating${r}`}
                      value={r}
                      checked={rating === String(r)}
                      onChange={this.handleInputChange}
                    />
                    <label className="form-check-label" htmlFor={`rating${r}`}>
                      {r}
                    </label>
                  </div>
                ))}
              </div>
{/* Description */}
              <div className="mb-3">
                <label htmlFor="description" className="form-label">Description</label>
                <textarea
                  className="form-control"
                  id="description"
                  name="description"
                  rows="3"
                  value={description}
                  onChange={this.handleInputChange}
                ></textarea>
              </div>
{/* Streaming Platforms */}
              <div className="mb-3">
                <label className="form-label d-block">Available on Streaming Platforms</label>
                <div className="form-check form-check-inline">
                  <input
                    className="form-check-input"
                    type="checkbox"
                    id="Netflix"
                    name="Netflix"
                    checked={streamingPlatforms.Netflix}
                    onChange={this.handleInputChange}
                  />
                  <label className="form-check-label" htmlFor="Netflix">Netflix</label>
                </div>
                <div className="form-check form-check-inline">
                  <input
                    className="form-check-input"
                    type="checkbox"
                    id="AmazonPrime"
                    name="AmazonPrime"
                    checked={streamingPlatforms.AmazonPrime}
                    onChange={this.handleInputChange}
                  />
                  <label className="form-check-label" htmlFor="Amazon Prime">Amazon Prime</label>
                </div>
                <div className="form-check form-check-inline">
                  <input
                    className="form-check-input"
                    type="checkbox"
                    id="disneyPlus"
                    name="disneyPlus"
                    checked={streamingPlatforms.disneyPlus}
                    onChange={this.handleInputChange}
                  />
                  <label className="form-check-label" htmlFor="disneyPlus">Disney+</label>
                </div>
                <div className="form-check form-check-inline">
                  <input
                    className="form-check-input"
                    type="checkbox"
                    id="others"
                    name="others"
                    checked={streamingPlatforms.others}
                    onChange={this.handleInputChange}
                  />
                  <label className="form-check-label" htmlFor="others">Others</label>
                </div>
              </div>
{/* Submit button */}
              <button type="submit" className="btn btn-primary">Add Movie</button>
            </form>
          </div>
        </div>
{/* Display the list of added movies */}
        {movies.length > 0 && (
          <div className="mt-4">
            <h4>Added Movies</h4>
            <table className="table table-striped">
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Director</th>
                  <th>Release Year</th>
                  <th>Genre</th>
                  <th>Rating</th>
                  <th>Available on Streaming Platforms</th>
                </tr>
              </thead>
              <tbody>
{/* Loop through movies and display each movie */}
                {movies.map((movie, index) => (
                  <tr key={index}>
                    <td>{movie.title}</td>
                    <td>{movie.director}</td>
                    <td>{movie.releaseYear}</td>
                    <td>{movie.genre}</td>
                    <td>{movie.rating}</td>
                    <td>
                      {/* This is the change to display platforms as a list */}
                      <ul className="list-unstyled">
                        {movie.streamingPlatforms.map((platform, i) => (
                          <li key={i}>{platform}</li>
                        ))}
                      </ul>
                    </td>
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

export default MovieForm;
