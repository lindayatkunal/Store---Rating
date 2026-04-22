import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "../pages/Login";
import Register from "../pages/Register";
import Dashboard from "../pages/Dashboard";
import Stores from "../pages/Stores";
import Ratings from "../pages/Ratings";
import AddStore from "../pages/AddStore";
import Admin from "../pages/Admin";
import OwnerDashboard from "../pages/OwnerDashboard";



export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Auth */}
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/owner" element={<OwnerDashboard />} />

        {/* App */}
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/stores" element={<Stores />} />
        <Route path="/ratings" element={<Ratings />} />
        <Route path="/add-store" element={<AddStore />} />
        <Route path="/admin" element={<Admin />} />

      </Routes>
    </BrowserRouter>
  );
}