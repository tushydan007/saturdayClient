import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./components/Login";
import Register from "./components/Register";
import Landing from "./components/Landing";
import DroneDataPage from "./components/DroneDataPage";
import GeoDataPage from "./components/GeoDataPage";
import SatelliteDataPage from "./components/SatelliteDataPage";
import ProtectedRoute from "./components/ProtectedRoute";
import Navbar from "./components/NavBar";

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Landing />
            </ProtectedRoute>
          }
        />
        <Route
          path="/satellite"
          element={
            <ProtectedRoute>
              <SatelliteDataPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/drone"
          element={
            <ProtectedRoute>
              <DroneDataPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/geo"
          element={
            <ProtectedRoute>
              <GeoDataPage />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    </>
  );
}

export default App;
