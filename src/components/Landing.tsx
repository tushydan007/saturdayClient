import React from "react";
import { Link } from "react-router-dom";

const Landing: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-100">
      <h1 className="text-4xl mb-8">Welcome to GeoData App</h1>
      <nav className="flex space-x-4">
        <Link to="/satellite" className="bg-blue-500 text-white p-4 rounded">
          Satellite Data
        </Link>
        <Link to="/drone" className="bg-blue-500 text-white p-4 rounded">
          Drone Data
        </Link>
        <Link to="/geo" className="bg-blue-500 text-white p-4 rounded">
          Geo Data
        </Link>
      </nav>
    </div>
  );
};

export default Landing;
