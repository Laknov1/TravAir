import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./OperatorDashboard.css";

const OperatorDashboard = () => {
  const user = JSON.parse(localStorage.getItem("user"));
  const [flightCount, setFlightCount] = useState(0);

  useEffect(() => {
    const fetchFlights = async () => {
      try {
        const user = JSON.parse(localStorage.getItem("user"));
        const res = await fetch("http://localhost:8080/api/flights", {
          headers: user?.token ? { Authorization: `Bearer ${user.token}` } : {},
        });
        let data = await res.json();
        data = data.filter(
          (f) => f.airline && f.airline.id === user.airline.id
        );
        setFlightCount(data.length);
      } catch {
        setFlightCount(0);
      }
    };
    if (user?.airline?.id) fetchFlights();
  }, [user]);

  return (
    <div className="dashboard-container">
      <h2>Welcome, {user?.name}!</h2>
      <p>
        You are managing <strong>{flightCount}</strong> flights for{" "}
        {user?.airline?.name}.
      </p>
      <Link
        to="/manage-flights"
        style={{ color: "#007bff", fontWeight: "bold" }}
      >
        Manage My Flights
      </Link>
    </div>
  );
};

export default OperatorDashboard;
