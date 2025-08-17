import React from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import "./index.css";
import DoctorDashboard from "./pages/DoctorDashboard";
import PatientDashboard from "./pages/PatientDashboard";
import ViewDoctors from "./pages/ViewDoctors";

function App() {
  const location = useLocation();

  // Default navbar
  let navbarProps = {
    title: "Doctor Appointment",
    links: [
      { label: "Home", path: "/" },
      { label: "Login", path: "/login" },
      { label: "Register", path: "/register" },
    ],
  };

  // Change navbar links based on path
  if (location.pathname === "/doctor-dashboard") {
    navbarProps = {
      title: "Doctor Appointment",
      links: [
        { label: "Doctor Dashboard", path: "/doctor-dashboard" },
        { label: "Logout", path: "/" },
      ],
    };
  }

  if (location.pathname === "/patient-dashboard" || location.pathname === "/view-doctors" ) {
    navbarProps = {
      title: "Doctor Appointment",
      links: [
        { label: "Patient Dashboard", path: "/patient-dashboard" },
        { label: "View Doctors", path: "/view-doctors" },
        { label: "Logout", path: "/" },
      ],
    };
  }

  return (
    <>
      <Navbar {...navbarProps} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/doctor-dashboard" element={<DoctorDashboard />} />
        <Route path="/patient-dashboard" element={<PatientDashboard />} />
        <Route path="/view-doctors" element={<ViewDoctors />} />
      </Routes>
    </>
  );
}

export default App;
