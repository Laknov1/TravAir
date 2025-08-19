import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./FlightDetails.css";

const formatDateTime = (dt) => {
  if (!dt) return "";
  return dt.replace("T", " ").slice(0, 16);
};

const FlightDetails = () => {
  const { flightId } = useParams();
  const navigate = useNavigate();
  const [flight, setFlight] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});
  const [passengerDetails, setPassengerDetails] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    passportNumber: "",
    dateOfBirth: "",
    gender: "",
    seatPreference: "",
  });

  useEffect(() => {
    const fetchFlight = async () => {
      setLoading(true);
      setError("");
      try {
  
        const res = await fetch(`http://localhost:8080/api/flights/${flightId}`);
        
        if (!res.ok) {
          const errorText = await res.text();
          throw new Error(`Failed to fetch flight details: ${res.status} ${res.statusText}`);
        }
        
        const data = await res.json();
        setFlight(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchFlight();
  }, [flightId]);

  const validateField = (name, value) => {
    const errors = {};
    
    if (name === 'firstName' || name === 'lastName') {
      const nameRegex = /^[a-zA-Z\s]+$/;
      if (!value.trim()) {
        errors[name] = `${name === 'firstName' ? 'First' : 'Last'} name is required`;
      } else if (value.trim().length < 2) {
        errors[name] = `${name === 'firstName' ? 'First' : 'Last'} name must be at least 2 characters long`;
      } else if (!nameRegex.test(value)) {
        errors[name] = `${name === 'firstName' ? 'First' : 'Last'} name can only contain letters and spaces`;
      }
    }
    
    if (name === 'email') {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!value.trim()) {
        errors.email = 'Email is required';
      } else if (!emailRegex.test(value)) {
        errors.email = 'Please enter a valid email address';
      }
    }
    
    if (name === 'phone') {
      const phoneRegex = /^[+]?[\d\s\-()]{10,15}$/;
      if (!value.trim()) {
        errors.phone = 'Phone number is required';
      } else if (!phoneRegex.test(value.replace(/\s/g, ''))) {
        errors.phone = 'Please enter a valid phone number (10-15 digits)';
      }
    }
    
    if (name === 'passportNumber') {
      const passportRegex = /^[A-Z0-9]{6,12}$/;
      if (!value.trim()) {
        errors.passportNumber = 'Passport number is required';
      } else if (!passportRegex.test(value.toUpperCase())) {
        errors.passportNumber = 'Passport number must be 6-12 alphanumeric characters';
      }
    }
    
    if (name === 'dateOfBirth') {
      if (!value) {
        errors.dateOfBirth = 'Date of birth is required';
      } else {
        const birthDate = new Date(value);
        const today = new Date();
        const age = today.getFullYear() - birthDate.getFullYear();
        const monthDiff = today.getMonth() - birthDate.getMonth();
        
        if (birthDate > today) {
          errors.dateOfBirth = 'Date of birth cannot be in the future';
        } else if (age < 2 || (age === 2 && monthDiff < 0)) {
          errors.dateOfBirth = 'Passenger must be at least 2 years old';
        } else if (age > 120) {
          errors.dateOfBirth = 'Please enter a valid date of birth';
        }
      }
    }
    
    if (name === 'gender') {
      if (!value) {
        errors.gender = 'Gender is required';
      }
    }
    
    return errors;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setPassengerDetails((prev) => ({
      ...prev,
      [name]: value,
    }));
    
    
    if (fieldErrors[name]) {
      setFieldErrors({ ...fieldErrors, [name]: '' });
    }
  };

  const validateForm = () => {
    const errors = {};
    

    const fields = ['firstName', 'lastName', 'email', 'phone', 'passportNumber', 'dateOfBirth', 'gender'];
    
    fields.forEach(field => {
      const fieldErrors = validateField(field, passengerDetails[field]);
      Object.assign(errors, fieldErrors);
    });
    
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
   
    const user = JSON.parse(localStorage.getItem("user"));
    if (!user) {
     
      localStorage.setItem("redirectAfterLogin", window.location.pathname);
   
      localStorage.setItem("tempPassengerDetails", JSON.stringify({
        passengerDetails,
        flightId,
        flight: flight
      }));
      
      navigate("/login");
      return;
    }
    

    if (!validateForm()) {
      return;
    }
    

    localStorage.setItem("passengerDetails", JSON.stringify(passengerDetails));
    localStorage.setItem("selectedFlight", JSON.stringify(flight));
    navigate(`/payment/${flightId}`);
  };

  if (loading)
    return <div className="dashboard-container">Loading flight details...</div>;
  if (error)
    return (
      <div className="dashboard-container" style={{ color: "red" }}>
        {error}
      </div>
    );
  if (!flight)
    return <div className="dashboard-container">Flight not found</div>;

  return (
    <div className="dashboard-container">
      <h1>Flight Details & Passenger Information</h1>

   
      <div
        style={{
          background: "#f8f9fa",
          padding: "2rem",
          borderRadius: "8px",
          marginBottom: "2rem",
          border: "1px solid #dee2e6",
        }}
      >
        <h2>Flight Information</h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "1rem",
          }}
        >
          <div>
            <strong>Airline:</strong> {flight.airline?.name || "-"}
          </div>
          <div>
            <strong>Flight Number:</strong> {flight.flightNumber || "-"}
          </div>
          <div>
            <strong>From:</strong> {flight.source}
          </div>
          <div>
            <strong>To:</strong> {flight.destination}
          </div>
          <div>
            <strong>Departure:</strong> {formatDateTime(flight.departureTime)}
          </div>
          <div>
            <strong>Arrival:</strong> {formatDateTime(flight.arrivalTime)}
          </div>
          <div>
            <strong>Available Seats:</strong> {flight.seatsAvailable}
          </div>
          <div>
            <strong>Price:</strong> ₹{flight.price}
          </div>
        </div>
      </div>

      <div
        style={{
          background: "#fff",
          padding: "2rem",
          borderRadius: "8px",
          border: "1px solid #dee2e6",
        }}
      >
        <h2>Passenger Details</h2>
        <form onSubmit={handleSubmit}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "1rem",
              marginBottom: "1rem",
            }}
          >
            <div>
              <label htmlFor="firstName">First Name *</label>
              <input
                type="text"
                id="firstName"
                name="firstName"
                value={passengerDetails.firstName}
                onChange={handleInputChange}
                required
                style={{
                  width: "100%",
                  padding: "0.5rem",
                  border: "1px solid #ccc",
                  borderRadius: "4px",
                  marginTop: "0.25rem",
                }}
              />
              {fieldErrors.firstName && (
                <div style={{ color: "red", fontSize: "0.8rem", marginTop: "0.25rem" }}>
                  {fieldErrors.firstName}
                </div>
              )}
            </div>
            <div>
              <label htmlFor="lastName">Last Name *</label>
              <input
                type="text"
                id="lastName"
                name="lastName"
                value={passengerDetails.lastName}
                onChange={handleInputChange}
                required
                style={{
                  width: "100%",
                  padding: "0.5rem",
                  border: "1px solid #ccc",
                  borderRadius: "4px",
                  marginTop: "0.25rem",
                }}
              />
            </div>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "1rem",
              marginBottom: "1rem",
            }}
          >
            <div>
              <label htmlFor="email">Email *</label>
              <input
                type="email"
                id="email"
                name="email"
                value={passengerDetails.email}
                onChange={handleInputChange}
                required
                style={{
                  width: "100%",
                  padding: "0.5rem",
                  border: "1px solid #ccc",
                  borderRadius: "4px",
                  marginTop: "0.25rem",
                }}
              />
            </div>
            <div>
              <label htmlFor="phone">Phone Number *</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={passengerDetails.phone}
                onChange={handleInputChange}
                required
                style={{
                  width: "100%",
                  padding: "0.5rem",
                  border: "1px solid #ccc",
                  borderRadius: "4px",
                  marginTop: "0.25rem",
                }}
              />
            </div>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "1rem",
              marginBottom: "1rem",
            }}
          >
            <div>
              <label htmlFor="passportNumber">Passport Number *</label>
              <input
                type="text"
                id="passportNumber"
                name="passportNumber"
                value={passengerDetails.passportNumber}
                onChange={handleInputChange}
                required
                style={{
                  width: "100%",
                  padding: "0.5rem",
                  border: "1px solid #ccc",
                  borderRadius: "4px",
                  marginTop: "0.25rem",
                }}
              />
            </div>
            <div>
              <label htmlFor="dateOfBirth">Date of Birth *</label>
              <input
                type="date"
                id="dateOfBirth"
                name="dateOfBirth"
                value={passengerDetails.dateOfBirth}
                onChange={handleInputChange}
                required
                style={{
                  width: "100%",
                  padding: "0.5rem",
                  border: "1px solid #ccc",
                  borderRadius: "4px",
                  marginTop: "0.25rem",
                }}
              />
            </div>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "1rem",
              marginBottom: "1rem",
            }}
          >
            <div>
              <label htmlFor="gender">Gender *</label>
              <select
                id="gender"
                name="gender"
                value={passengerDetails.gender}
                onChange={handleInputChange}
                required
                style={{
                  width: "100%",
                  padding: "0.5rem",
                  border: "1px solid #ccc",
                  borderRadius: "4px",
                  marginTop: "0.25rem",
                }}
              >
                <option value="">Select Gender</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div>
              <label htmlFor="seatPreference">Seat Preference</label>
              <select
                id="seatPreference"
                name="seatPreference"
                value={passengerDetails.seatPreference}
                onChange={handleInputChange}
                style={{
                  width: "100%",
                  padding: "0.5rem",
                  border: "1px solid #ccc",
                  borderRadius: "4px",
                  marginTop: "0.25rem",
                }}
              >
                <option value="">No Preference</option>
                <option value="window">Window</option>
                <option value="aisle">Aisle</option>
                <option value="middle">Middle</option>
              </select>
            </div>
          </div>

          <div style={{ marginTop: "2rem", textAlign: "center" }}>
            <button
              type="submit"
              style={{
                padding: "0.75rem 2rem",
                fontSize: "1.1rem",
                borderRadius: "6px",
                border: "none",
                background: "#007bff",
                color: "#fff",
                fontWeight: "bold",
                cursor: "pointer",
                minWidth: "200px",
              }}
            >
              Proceed to Payment
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default FlightDetails;
