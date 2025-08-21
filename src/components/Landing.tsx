import { getToken } from "@/utils/jwt";
import { Link, Navigate } from "react-router-dom";

const Landing = () => {
  const token = getToken();

  if (token === "undefined" || !token) {
    // If user is not logged in, redirect to login
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-100 px-4 md:px-6">
      <h1 className="text-4xl mb-8">Welcome to Data Types App</h1>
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
