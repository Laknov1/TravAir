import React, { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "./LiveFlightMap.css";

import iconUrl from "leaflet/dist/images/marker-icon.png";
import iconShadow from "leaflet/dist/images/marker-shadow.png";

import iconRetinaUrl from "leaflet/dist/images/marker-icon-2x.png";

const DefaultIcon = L.icon({
  iconRetinaUrl,
  iconUrl,
  shadowUrl: iconShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});
L.Marker.prototype.options.icon = DefaultIcon;

const INDIA_CENTER = [22.5937, 78.9629];
const ZOOM = 5;

const LiveFlightMap = () => {
  const [flights, setFlights] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchFlights = async () => {
      setLoading(true);
      setError("");
      try {
        const user = JSON.parse(localStorage.getItem("user"));
        const headers = {};
        if (user?.token) {
          headers.Authorization = `Bearer ${user.token}`;
        }

        const res = await fetch(
          "http://localhost:8080/api/flights/live-flights",
          { headers }
        );
        if (!res.ok) throw new Error("Failed to fetch flight data");
        const data = await res.json();
        setFlights(data.states || []);
        console.log("Fetched flights:", data.states);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchFlights();
    const interval = setInterval(fetchFlights, 30000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div
      style={{
        width: "1000px",
        maxWidth: 1200,
        margin: "2rem auto",
        boxShadow: "0 4px 24px rgba(0,0,0,0.08)",
        borderRadius: 16,
        background: "#fff",
        padding: "1.5rem 1rem 2rem 1rem",
        position: "relative",
      }}
    >
      <h2
        style={{
          textAlign: "center",
          marginBottom: "1.5rem",
          fontWeight: 700,
          letterSpacing: 1,
        }}
      >
        Live Air Traffic Over India
      </h2>
      {loading && (
        <div style={{ textAlign: "center" }}>Loading live flights...</div>
      )}
      {error && (
        <div style={{ color: "red", textAlign: "center" }}>{error}</div>
      )}
      <MapContainer
        center={INDIA_CENTER}
        zoom={ZOOM}
        style={{ width: "100%", height: 600, borderRadius: 12 }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {flights.map((flight, idx) => {
          const [icao24, callsign, , , , lon, lat] = flight;
          if (!lat || !lon) return null;
          return (
            <Marker key={idx} position={[lat, lon]}>
              <Popup>
                <div>
                  <strong>Callsign:</strong> {callsign || "N/A"}
                  <br />
                  <a
                    href={`https://opensky-network.org/aircraft-profile?icao24=${icao24}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View on OpenSky
                  </a>
                </div>
              </Popup>
            </Marker>
          );
        })}
      </MapContainer>
    </div>
  );
};

export default LiveFlightMap;
