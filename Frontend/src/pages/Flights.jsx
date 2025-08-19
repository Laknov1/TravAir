import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./Flights.css";

const formatDateTime = (dt) => {
  if (!dt) return "";
  return dt.replace("T", " ").slice(0, 16);
};

const Flights = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [flights, setFlights] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

 
  const params = new URLSearchParams(location.search);
  const source = params.get("source") || "";
  const destination = params.get("destination") || "";
  const date = params.get("date") || "";

  useEffect(() => {
    const fetchFlights = async () => {
      setLoading(true);
      setError("");
      try {
    
        const res = await fetch("http://localhost:8080/api/flights");
        
        if (!res.ok) {
          const errorText = await res.text();
          console.error("Error response:", errorText);
          throw new Error(`Failed to fetch flights: ${res.status} ${res.statusText}`);
        }
        let data = await res.json();
        if (source || destination || date) {
          data = data.filter((f) => {
            const matchesSource = source
              ? f.source.toLowerCase() === source.toLowerCase()
              : true;
            const matchesDestination = destination
              ? f.destination.toLowerCase() === destination.toLowerCase()
              : true;
            const matchesDate = date
              ? f.departureTime && f.departureTime.startsWith(date)
              : true;
            return matchesSource && matchesDestination && matchesDate;
          });
        }
        setFlights(data);
      } catch (err) {
        console.error("Fetch error:", err); 
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchFlights();
  }, [source, destination, date]);

  const handleBook = (flightId) => {
    navigate(`/flight/${flightId}`);
  };

  return (
    <div className="dashboard-container">
      <h1>Flights</h1>
      <p>View and search for available flights here.</p>
      {loading && <div>Loading flights...</div>}
      {error && <div style={{ color: "red" }}>{error}</div>}
      {!loading && !error && flights.length === 0 && (
        <div>No flights found.</div>
      )}
      {!loading && !error && flights.length > 0 && (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "2rem",
            marginTop: "2rem",
          }}
        >
          {flights.map((flight) => (
            <div
              key={flight.id}
              style={{
                border: "1px solid #dee2e6",
                borderRadius: 10,
                padding: "2rem",
                background: "#fff",
                boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
                display: "flex",
                flexDirection: "column",
                gap: "1.2rem",
                maxWidth: 1000,
                width: "100%",
                margin: "0 auto",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                {flight.airline?.logoUrl && (
                  <img
                    src={flight.airline.logoUrl}
                    alt={flight.airline.name}
                    style={{
                      width: 48,
                      height: 48,
                      objectFit: "contain",
                      marginRight: 12,
                    }}
                  />
                )}
                <div>
                  <div style={{ fontWeight: 600, fontSize: 20 }}>
                    {flight.airline?.name || "-"}
                  </div>
                  <div style={{ color: "#888", fontSize: 14 }}>
                    Flight #{flight.flightNumber || "-"}
                  </div>
                </div>
              </div>
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: 24,
                  fontSize: 16,
                }}
              >
                <div>
                  <strong>From:</strong> {flight.source}
                </div>
                <div>
                  <strong>To:</strong> {flight.destination}
                </div>
                <div>
                  <strong>Departure:</strong>{" "}
                  {formatDateTime(flight.departureTime)}
                </div>
                <div>
                  <strong>Arrival:</strong> {formatDateTime(flight.arrivalTime)}
                </div>
              </div>
              <div style={{ display: "flex", gap: 32, alignItems: "center" }}>
                <div>
                  <strong>Seats:</strong> {flight.seatsAvailable}
                </div>
                <div>
                  <strong>Price:</strong>{" "}
                  <span style={{ color: "#007bff", fontWeight: 600 }}>
                    ₹{flight.price}
                  </span>
                </div>
                <button
                  onClick={() => handleBook(flight.id)}
                  style={{
                    padding: "0.5rem 1.5rem",
                    borderRadius: "6px",
                    border: "none",
                    background: "#007bff",
                    color: "#fff",
                    fontWeight: "bold",
                    cursor: "pointer",
                    marginLeft: "auto",
                  }}
                >
                  Book
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Flights;
