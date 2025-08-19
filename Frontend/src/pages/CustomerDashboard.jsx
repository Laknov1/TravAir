import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./CustomerDashboard.css";

const CustomerDashboard = () => {
  const user = JSON.parse(localStorage.getItem("user"));
  const [bookingCount, setBookingCount] = useState(0);

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const user = JSON.parse(localStorage.getItem("user"));
        const res = await fetch("http://localhost:8080/api/bookings", {
          headers: user?.token ? { Authorization: `Bearer ${user.token}` } : {},
        });
        let data = await res.json();
        data = data.filter((b) => b.user && b.user.id === user.id);
        setBookingCount(data.length);
      } catch {
        setBookingCount(0);
      }
    };
    if (user?.id) fetchBookings();
  }, [user]);

  return (
    <div className="dashboard-container">
      <h2>Welcome, {user?.name}!</h2>
      <p>
        You have <strong>{bookingCount}</strong> bookings.
      </p>
      <Link to="/bookings" style={{ color: "#007bff", fontWeight: "bold" }}>
        View My Bookings
      </Link>
    </div>
  );
};

export default CustomerDashboard;
