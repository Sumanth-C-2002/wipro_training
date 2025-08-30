import React, { useEffect, useState } from 'react';

// Component to show loading message
const LoadingComponent = () => (
  <div className="alert alert-info text-center">Loading product details...</div>
);

// Component to show error message
const ErrorComponent = () => (
  <div className="alert alert-warning text-center">⚠️ Error fetching product details</div>
);

// Component to display product details
const ProductComponent = ({ product }) => (
  <div className="card p-3 text-start">
    <h5>Electronic Product Details</h5>
    <p><strong>Name:</strong> {product.name}</p>
    <p><strong>Brand:</strong> {product.brand}</p>
    <p><strong>Price:</strong> ₹{product.price}</p>
    <p><strong>Category:</strong> {product.category}</p>
{/* Show Premium or Budget based on price */}
    <p><strong>Brand:</strong> {product.price > 50000 ? "Premium Product" : "Budget Product"}</p>
{/* Show warranty info */}
    <p><strong>Warranty:</strong> {product.warranty > 0 ? `${product.warranty} years` : "No Warranty"}</p>
{/* Show stock status */}
    <p>{product.availability ? "✅ In Stock" : "❌ Out of Stock"}</p>
{/* Show special offer for laptops */}
    <p>{product.category === "Laptop" ? "🎒 Free Laptop Bag Offer" : null}</p>
  </div>
);


// Main component to handle loading, error, and product display
const MainComponent = () => {
// State for loading, error, and product data
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [product, setProduct] = useState(null);
// useEffect runs once after component mounts
  useEffect(() => {
// Simulate API call with setTimeout
    setTimeout(() => {
      const success = true; // Change to false to test error state
 // If success set product data ; else set error
      success
        ? setProduct({
            name: "Sony Bravia TV",
            brand: "Sony",
            price: 65000,
            category: "TV",
            warranty: 2,
            availability: true
          })
        : setError(true);
// Stop loading after data is set
      setLoading(false);
    }, 2000);
  }, []);

  return (
    <div className="container mt-5">
      <h4 className="text-center mb-4">Conditional Rendering with Multiple Components</h4>
{/* Conditional rendering based on loading, error, or product */}
      {
        loading
          ? <LoadingComponent />
          : error
            ? <ErrorComponent />
            : <ProductComponent product={product} />
      }
    </div>
  );
};

export default MainComponent;

