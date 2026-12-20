import React from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";
const Navbar = () => {
  return (
    <>
      <div className="navbar">
        <div className="navContainer">
          <Link className="logo" to="/">Booking App</Link>
          <div className="navItems">
            <Link className="navBtn" to="/profile">Account</Link>
            <Link className="navBtn" to="/register">Register</Link>
            <Link className="navBtn" to="/login">Login</Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
