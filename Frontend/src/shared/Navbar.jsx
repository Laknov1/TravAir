import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));
  const [menuOpen, setMenuOpen] = useState(false);

  const handleSignOut = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  const getRoleLinks = () => {
    if (!user) return null;
    switch (user.role) {
      case "CUSTOMER":
        return (
          <>
            <Link to="/dashboard/customer" onClick={() => setMenuOpen(false)}>
              Dashboard
            </Link>
            <Link to="/bookings" onClick={() => setMenuOpen(false)}>
              Bookings
            </Link>
            <Link to="/flights" onClick={() => setMenuOpen(false)}>
              Flights
            </Link>
            <Link to="/profile" onClick={() => setMenuOpen(false)}>
              Profile
            </Link>
          </>
        );
      case "OPERATOR":
        return (
          <>
            <Link to="/dashboard/operator" onClick={() => setMenuOpen(false)}>
              Dashboard
            </Link>
            <Link to="/manage-flights" onClick={() => setMenuOpen(false)}>
              Manage Flights
            </Link>
            <Link to="/profile" onClick={() => setMenuOpen(false)}>
              Profile
            </Link>
          </>
        );
      case "ADMIN":
        return (
          <>
            <Link to="/dashboard/admin" onClick={() => setMenuOpen(false)}>
              Dashboard
            </Link>
            <Link to="/manage-airlines" onClick={() => setMenuOpen(false)}>
              Manage Airlines
            </Link>
            <Link to="/manage-operators" onClick={() => setMenuOpen(false)}>
              Manage Operators
            </Link>
            <Link to="/profile" onClick={() => setMenuOpen(false)}>
              Profile
            </Link>
          </>
        );
      default:
        return null;
    }
  };

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <Link to="/" onClick={() => setMenuOpen(false)}>
          TravAir
        </Link>
        <button
          className="navbar-toggle"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label="Toggle menu"
        >
          <span className="navbar-hamburger" />
        </button>
      </div>
      <div className={`navbar-links${menuOpen ? " open" : ""}`}>
        <Link to="/" onClick={() => setMenuOpen(false)}>
          Home
        </Link>
        <Link to="/contact" onClick={() => setMenuOpen(false)}>
          Contact Us
        </Link>
        {user && getRoleLinks()}
        {!user && (
          <>
            <Link to="/login" onClick={() => setMenuOpen(false)}>
              Login
            </Link>
            <Link to="/signup" onClick={() => setMenuOpen(false)}>
              Sign Up
            </Link>
          </>
        )}
        {user && (
          <button
            onClick={() => {
              setMenuOpen(false);
              handleSignOut();
            }}
            className="sign-out-btn"
          >
            Sign Out
          </button>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
