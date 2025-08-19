import React, { useEffect, useState } from "react";
import "./ManageFlights.css";

const ManageFlights = () => {
  const user = JSON.parse(localStorage.getItem("user"));
  const airlineId = user?.airline?.id;
  const [flights, setFlights] = useState([]);
  const [flight, setFlight] = useState({
    flightNumber: "",
    source: "",
    destination: "",
    departureTime: "",
    arrivalTime: "",
    seatsAvailable: "",
    price: "",
  });
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchFlights();
  }, []);

  const fetchFlights = async () => {
    setLoading(true);
    try {
      const user = JSON.parse(localStorage.getItem("user"));
      const res = await fetch("http://localhost:8080/api/flights", {
        headers: user?.token ? { Authorization: `Bearer ${user.token}` } : {},
      });
      let data = await res.json();
      data = data.filter((f) => f.airline && f.airline.id === airlineId);
      setFlights(data);
    } catch {
      setFlights([]);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFlight({ ...flight, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg("");
    setLoading(true);
    try {
      const user = JSON.parse(localStorage.getItem("user"));
      const headers = { "Content-Type": "application/json" };
      if (user?.token) {
        headers.Authorization = `Bearer ${user.token}`;
      }

      const res = await fetch("http://localhost:8080/api/flights", {
        method: "POST",
        headers,
        body: JSON.stringify({
          flightNumber: flight.flightNumber,
          airline: { id: airlineId },
          source: flight.source,
          destination: flight.destination,
          departureTime: flight.departureTime,
          arrivalTime: flight.arrivalTime,
          seatsAvailable: Number(flight.seatsAvailable),
          price: Number(flight.price),
        }),
      });
      if (!res.ok) {
        setMsg("Failed to add flight. Please try again.");
      } else {
        setMsg("Flight added successfully!");
        setFlight({
          flightNumber: "",
          source: "",
          destination: "",
          departureTime: "",
          arrivalTime: "",
          seatsAvailable: "",
          price: "",
        });
        fetchFlights();
      }
    } catch (err) {
      setMsg("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (flightId) => {
    if (!window.confirm("Are you sure you want to delete this flight?")) return;
    setLoading(true);
    try {
      const user = JSON.parse(localStorage.getItem("user"));
      const headers = {};
      if (user?.token) {
        headers.Authorization = `Bearer ${user.token}`;
      }

      await fetch(`http://localhost:8080/api/flights/${flightId}`, {
        method: "DELETE",
        headers,
      });
      fetchFlights();
    } catch {}
    setLoading(false);
  };

  return (
    <div className="dashboard-container">
      <h2>Manage Flights</h2>
      <form
        onSubmit={handleSubmit}
        style={{ marginTop: "2rem", width: "100%", maxWidth: 500 }}
      >
        <h3>Add New Flight</h3>
        <p>Flight Number</p>
        <input
          name="flightNumber"
          value={flight.flightNumber}
          onChange={handleChange}
          placeholder="Flight Number"
          required
          className="flight-form-input"
          style={{ width: "100%", marginBottom: 8 }}
        />
        <p>Source</p>
        <input
          name="source"
          value={flight.source}
          onChange={handleChange}
          placeholder="Source"
          required
          className="flight-form-input"
          style={{ width: "100%", marginBottom: 8 }}
        />
        <p>Destination</p>
        <input
          name="destination"
          value={flight.destination}
          onChange={handleChange}
          placeholder="Destination"
          required
          className="flight-form-input"
          style={{ width: "100%", marginBottom: 8 }}
        />
        <p>Departure Time</p>
        <input
          name="departureTime"
          type="datetime-local"
          value={flight.departureTime}
          onChange={handleChange}
          required
          className="flight-form-input"
          style={{ width: "100%", marginBottom: 8 }}
        />
        <p>Arrival Time</p>
        <input
          name="arrivalTime"
          type="datetime-local"
          value={flight.arrivalTime}
          onChange={handleChange}
          required
          className="flight-form-input"
          style={{ width: "100%", marginBottom: 8 }}
        />
        <p>Seats Available</p>
        <input
          name="seatsAvailable"
          type="number"
          value={flight.seatsAvailable}
          onChange={handleChange}
          required
          min="1"
          className="flight-form-input"
          style={{ width: "100%", marginBottom: 8 }}
        />
        <p>Price</p>
        <input
          name="price"
          type="number"
          value={flight.price}
          onChange={handleChange}
          required
          min="0"
          step="0.01"
          className="flight-form-input"
          style={{ width: "100%", marginBottom: 8 }}
        />
        <button type="submit" disabled={loading}>
          {loading ? "Adding..." : "Add Flight"}
        </button>
      </form>
      <h3 style={{ marginTop: 32 }}>My Flights</h3>
      {loading ? (
        <div>Loading flights...</div>
      ) : flights.length === 0 ? (
        <div>No flights found.</div>
      ) : (
        <table
          style={{ width: "100%", borderCollapse: "collapse", marginTop: 16 }}
        >
          <thead>
            <tr>
              <th>Flight Number</th>
              <th>Source</th>
              <th>Destination</th>
              <th>Departure</th>
              <th>Arrival</th>
              <th>Seats</th>
              <th>Price</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {flights.map((f) => (
              <tr key={f.id}>
                <td>{f.flightNumber}</td>
                <td>{f.source}</td>
                <td>{f.destination}</td>
                <td>{f.departureTime?.replace("T", " ").slice(0, 16)}</td>
                <td>{f.arrivalTime?.replace("T", " ").slice(0, 16)}</td>
                <td>{f.seatsAvailable}</td>
                <td>₹{f.price}</td>
                <td>
                  <button
                    onClick={() => handleDelete(f.id)}
                    style={{ color: "red" }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      {msg && (
        <div
          style={{
            color: msg.includes("success") ? "green" : "red",
            marginTop: 8,
          }}
        >
          {msg}
        </div>
      )}
    </div>
  );
};

export default ManageFlights;
