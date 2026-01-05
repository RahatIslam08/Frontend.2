import React from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";
import myPhoto from "../assets/myPhoto.png"; 

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-container">

          {/* LOGO – LEFT SIDE */}
    <Link to="/" className="navbar-logo">
  <img
    src={myPhoto}
    alt="Website Logo"
    className="logo-image"
  />
</Link>

        <div className="navbar-menu">
          <Link to="/services" className="navbar-link">Services</Link>
          <Link to="/services" className="navbar-button">Lift</Link>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;
