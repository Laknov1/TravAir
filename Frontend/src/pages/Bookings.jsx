import React, { useEffect, useState, useMemo, useCallback } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./Bookings.css";

const Bookings = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const user = useMemo(() => JSON.parse(localStorage.getItem("user")), []);

  const fetchBookings = useCallback(async () => {
    try {
      const user = JSON.parse(localStorage.getItem("user"));
      if (!user) {
        navigate("/login");
        return;
      }

      const res = await fetch(`http://localhost:8080/api/bookings?userId=${user.id}`, {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      });

      if (res.ok) {
        const data = await res.json();
        setBookings(data);
      } else if (res.status === 401) {
       
        localStorage.removeItem("user");
        navigate("/login", { 
          state: { 
            message: "Your session has expired. Please log in again."
          } 
        });
        return;
      } else {
        const errorData = await res.json();
        setError(errorData.message || "Failed to fetch bookings");
      }
    } catch (err) {
      console.error("Error fetching bookings:", err);
      setError("An error occurred while fetching your bookings.");
    } finally {
      setLoading(false);
    }
  }, [navigate]);

  useEffect(() => {
    
    const state = location.state;
    if (state?.message) {
      setError(state.message);
      
      window.history.replaceState({}, document.title);
    }

    fetchBookings();
  }, [fetchBookings, location]);

  return (
    <div className="dashboard-container">
      <h1>Bookings</h1>
      <p>View your bookings here.</p>
      {successMessage && (
        <div
          style={{
            margin: "1rem 0",
            padding: "1rem",
            background: "#d4edda",
            color: "#155724",
            borderRadius: "4px",
            border: "1px solid #c3e6cb",
          }}
        >
          {successMessage}
        </div>
      )}
      <button
        onClick={fetchBookings}
        style={{
          marginBottom: "1rem",
          padding: "0.5rem 1rem",
          borderRadius: 6,
          border: "none",
          background: "#007bff",
          color: "#fff",
          fontWeight: "bold",
          cursor: "pointer",
        }}
      >
        Refresh
      </button>
      {loading && <div>Loading bookings...</div>}
      {error && <div style={{ color: "red" }}>{error}</div>}
      {!loading && !error && bookings.length === 0 && (
        <div>No bookings found.</div>
      )}
      {!loading && !error && bookings.length > 0 && (
        <table
          style={{
            width: "100%",
            marginTop: "2rem",
            borderCollapse: "collapse",
          }}
        >
          <thead>
            <tr>
              <th style={{ borderBottom: "1px solid #ccc", padding: "0.5rem" }}>
                Airline
              </th>
              <th style={{ borderBottom: "1px solid #ccc", padding: "0.5rem" }}>
                Flight Number
              </th>
              <th style={{ borderBottom: "1px solid #ccc", padding: "0.5rem" }}>
                Source
              </th>
              <th style={{ borderBottom: "1px solid #ccc", padding: "0.5rem" }}>
                Destination
              </th>
              <th style={{ borderBottom: "1px solid #ccc", padding: "0.5rem" }}>
                Departure
              </th>
              <th style={{ borderBottom: "1px solid #ccc", padding: "0.5rem" }}>
                Arrival
              </th>
              <th style={{ borderBottom: "1px solid #ccc", padding: "0.5rem" }}>
                Status
              </th>
              <th style={{ borderBottom: "1px solid #ccc", padding: "0.5rem" }}>
                Passenger
              </th>
              <th style={{ borderBottom: "1px solid #ccc", padding: "0.5rem" }}>
                Amount
              </th>
              <th style={{ borderBottom: "1px solid #ccc", padding: "0.5rem" }}>
                Payment ID
              </th>
              <th style={{ borderBottom: "1px solid #ccc", padding: "0.5rem" }}>
                Booking Date
              </th>
            </tr>
          </thead>
          <tbody>
            {bookings.map((booking) => (
              <tr key={booking.id}>
                <td
                  style={{
                    padding: "0.5rem",
                    borderBottom: "1px solid #eee",
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                  }}
                >
                  {booking.flight?.airline?.logoUrl && (
                    <img
                      src={booking.flight.airline.logoUrl}
                      alt={booking.flight.airline.name}
                      style={{
                        width: 32,
                        height: 32,
                        objectFit: "contain",
                        marginRight: 8,
                      }}
                    />
                  )}
                  <span>{booking.flight?.airline?.name || "-"}</span>
                </td>
                <td
                  style={{ padding: "0.5rem", borderBottom: "1px solid #eee" }}
                >
                  {booking.flight?.flightNumber || "-"}
                </td>
                <td
                  style={{ padding: "0.5rem", borderBottom: "1px solid #eee" }}
                >
                  {booking.flight?.source || "-"}
                </td>
                <td
                  style={{ padding: "0.5rem", borderBottom: "1px solid #eee" }}
                >
                  {booking.flight?.destination || "-"}
                </td>
                <td
                  style={{ padding: "0.5rem", borderBottom: "1px solid #eee" }}
                >
                  {booking.flight?.departureTime
                    ?.replace("T", " ")
                    .slice(0, 16) || "-"}
                </td>
                <td
                  style={{ padding: "0.5rem", borderBottom: "1px solid #eee" }}
                >
                  {booking.flight?.arrivalTime
                    ?.replace("T", " ")
                    .slice(0, 16) || "-"}
                </td>
                <td
                  style={{ padding: "0.5rem", borderBottom: "1px solid #eee" }}
                >
                  {booking.status || "-"}
                </td>
                <td
                  style={{ padding: "0.5rem", borderBottom: "1px solid #eee" }}
                >
                  {booking.passenger &&
                  booking.passenger.firstName &&
                  booking.passenger.lastName
                    ? `${booking.passenger.firstName} ${booking.passenger.lastName}`
                    : "-"}
                </td>
                <td
                  style={{ padding: "0.5rem", borderBottom: "1px solid #eee" }}
                >
                  {booking.payment && booking.payment.amount
                    ? `₹${booking.payment.amount}`
                    : "-"}
                </td>
                <td
                  style={{ padding: "0.5rem", borderBottom: "1px solid #eee" }}
                >
                  {booking.payment && booking.payment.razorpayPaymentId
                    ? booking.payment.razorpayPaymentId.slice(-8)
                    : "-"}
                </td>
                <td
                  style={{ padding: "0.5rem", borderBottom: "1px solid #eee" }}
                >
                  {booking.bookingDate?.replace("T", " ").slice(0, 16) || "-"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default Bookings;
