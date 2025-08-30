import React, { useState } from 'react';

// Data for furniture items ---
const furnitureData = {
  Chair: {
    name: 'Office Chair',
    price: '₹ 3500',
    material: 'Plastic',
    size: '40cm x 50cm x 80cm',
    brand: 'Nilkamal',
  },
  Table: {
    name: 'Dining Table',
    price: '₹ 6000',
    material: 'Wood and Metal',
    size: '120cm x 50cm x 85cm',
    brand: 'IKEA',
  },
  Sofa: {
    name: '2-Seater Sofa',
    price: '₹ 16000',
    material: 'Fabric and Foam',
    size: '130cm x 70cm x 90cm',
    brand: 'Urban Ladder',
  },
  Bed: {
    name: 'Bed',
    price: '₹ 25000',
    material: 'Solid Wood',
    size: '140cm x 200cm x 30cm',
    brand: 'Wakefit',
  },
};

// --- SVG Icons 
const ChairIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chair">
    <path d="M7 16V9a3 3 0 0 1 3-3h4a3 3 0 0 1 3 3v7"/><path d="M5 21v-1a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v1"/><path d="M12 12V6"/><path d="M12 12h6"/><path d="M12 12H6"/>
  </svg>
);

const TableIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-table">
    <path d="M12 3v18"/><path d="M21 9H3"/><path d="M21 15H3"/><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/>
  </svg>
);

const SofaIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-sofa">
    <path d="M21 9v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="M8 12h8"/><path d="M9 17v2a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-2"/><path d="M15 17v2a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1v-2"/>
  </svg>
);

const BedIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-bed"
  >
    {/* Bed base */}
    <path d="M3 10h18a2 2 0 0 1 2 2v8H1v-8a2 2 0 0 1 2-2z" />
    {/* Pillows */}
    <rect x="3" y="6" width="7" height="4" rx="1" />
    <rect x="14" y="6" width="7" height="4" rx="1" />
    {/* Legs */}
    <line x1="1" y1="20" x2="1" y2="22" />
    <line x1="23" y1="20" x2="23" y2="22" />
  </svg>
);




// --- Component for Chair details ---
const ChairDetails = ({ data }) => (
  <div className="card shadow-sm p-3 w-100">
    <div className="d-flex align-items-center mb-10">
      <ChairIcon />
      <h5 className="mb-0 fw-bold">{data.name}</h5>
    </div>
    <ul className="list-unstyled mb-0 text-start">
      <li>
        <strong>Name:</strong> {data.name}
      </li>
      <li>
        <strong>Price:</strong> {data.price}
      </li>
      <li>
        <strong>Material:</strong> {data.material}
      </li>
      <li>
        <strong>Size:</strong> {data.size}
      </li>
      <li>
        <strong>Brand:</strong> {data.brand}
      </li>
    </ul>
  </div>
);

// --- Component for Table details ---
const TableDetails = ({ data }) => (
  <div >
    <div className="flex items-center space-x-2 text-2xl font-bold mb-4">
      <TableIcon />
      <span>{data.name}</span>
    </div>
    <div className="text-left w-full space-y-2 text-gray-700">
      <p><strong>Name:</strong> {data.name}</p>
      <p><strong>Price:</strong> {data.price}</p>
      <p><strong>Material:</strong> {data.material}</p>
      <p><strong>Size:</strong> {data.size}</p>
      <p><strong>Brand:</strong> {data.brand}</p>
    </div>
  </div>
);

// --- Component for Sofa details ---
const SofaDetails = ({ data }) => (
  <div className="flex flex-col items-center p-6 bg-white rounded-xl shadow-lg w-full transition-all duration-300 transform hover:scale-105">
    <div className="flex items-center space-x-2 text-2xl font-bold mb-4">
      <SofaIcon />
      <span>{data.name}</span>
    </div>
    <div className="text-left w-full space-y-2 text-gray-700">
      <p><strong>Name:</strong> {data.name}</p>
      <p><strong>Price:</strong> {data.price}</p>
      <p><strong>Material:</strong> {data.material}</p>
      <p><strong>Size:</strong> {data.size}</p>
      <p><strong>Brand:</strong> {data.brand}</p>
    </div>
  </div>
);

// --- Component for Bed details ---
const BedDetails = ({ data }) => (
  <div className="flex flex-col items-center p-6 bg-white rounded-xl shadow-lg w-full transition-all duration-300 transform hover:scale-105">
    <div className="flex items-center space-x-2 text-2xl font-bold mb-4">
      <BedIcon />
      <span>{data.name}</span>
    </div>
    <div className="text-left w-full space-y-2 text-gray-700">
      <p><strong>Name:</strong> {data.name}</p>
      <p><strong>Price:</strong> {data.price}</p>
      <p><strong>Material:</strong> {data.material}</p>
      <p><strong>Size:</strong> {data.size}</p>
      <p><strong>Brand:</strong> {data.brand}</p>
    </div>
  </div>
);

// --- Main App Component ---
export default function MainApp() {
  const [selectedFurniture, setSelectedFurniture] = useState('Chair');

  const handleSelectChange = (event) => {
    setSelectedFurniture(event.target.value);
  };

  const renderFurnitureDetails = () => {
    switch (selectedFurniture) {
      case 'Chair':
        return <ChairDetails data={furnitureData.Chair} />;
      case 'Table':
        return <TableDetails data={furnitureData.Table} />;
      case 'Sofa':
        return <SofaDetails data={furnitureData.Sofa} />;
      case 'Bed':
        return <BedDetails data={furnitureData.Bed} />;
      default:
        return <p className="text-gray-500">Please select a furniture item.</p>;
    }
  };

  return (
    <div className="container min-vh-50 d-flex flex-column justify-content-center align-items-center bg-light">
      <div className="text-center mb-4">
        <h1 className="fw-bold display-5">Furniture Store</h1>
      </div>
      <div className="w-full max-w-sm">
        <div className="mb-3">
          <select
            value={selectedFurniture}
            onChange={handleSelectChange}
            className="block w-full px-4 py-3 text-lg bg-white border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 cursor-pointer appearance-none"
          >
            <option value="Chair">Chair</option>
            <option value="Table">Table</option>
            <option value="Sofa">Sofa</option>
            <option value="Bed">Bed</option>
          </select>
        </div>
        <div className="flex items-center justify-center w-full">
          {renderFurnitureDetails()}
        </div>
      </div>
    </div>
  );
}
