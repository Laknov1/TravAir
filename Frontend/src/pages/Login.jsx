import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";

const Login = () => {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const validateField = (name, value) => {
    const errors = {};
    
    if (name === 'email') {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!value.trim()) {
        errors.email = 'Email is required';
      } else if (!emailRegex.test(value)) {
        errors.email = 'Please enter a valid email address';
      }
    }
    
    if (name === 'password') {
      if (!value) {
        errors.password = 'Password is required';
      } else if (value.length < 8) {
        errors.password = 'Password must be at least 8 characters long';
      }
    }
    
    return errors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
    
   
    if (fieldErrors[name]) {
      setFieldErrors({ ...fieldErrors, [name]: '' });
    }

    const errors = validateField(name, value);
    if (Object.keys(errors).length > 0) {
      setFieldErrors({ ...fieldErrors, ...errors });
    }
  };

  const validateForm = () => {
    const errors = {};
    

    const emailErrors = validateField('email', form.email);
    Object.assign(errors, emailErrors);
    

    const passwordErrors = validateField('password', form.password);
    Object.assign(errors, passwordErrors);
    
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    

    if (!validateForm()) {
      return;
    }
    
    setLoading(true);
    try {
      const res = await fetch("http://localhost:8080/api/users/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) {
        const msg = await res.text();
        setError(msg);
      } else {
        const resJson = await res.json();
        const user = resJson.user;
        const token = resJson.token;
        setError("");
        localStorage.setItem("user", JSON.stringify({ ...user, token }));
        

        const pendingBooking = sessionStorage.getItem('pendingBooking');
        
        if (pendingBooking && user.role === "CUSTOMER") {
          try {
            const { flight, passengerDetails } = JSON.parse(pendingBooking);
        
            localStorage.setItem("selectedFlight", JSON.stringify(flight));
            localStorage.setItem("passengerDetails", JSON.stringify(passengerDetails));
          
            sessionStorage.removeItem('pendingBooking');
          
            navigate(`/payment/${flight.id}`);
            return;
          } catch (err) {
            console.error("Error processing pending booking:", err);
      
          }
        }
    
        const redirectAfterLogin = localStorage.getItem("redirectAfterLogin");
        const tempPassengerDetails = localStorage.getItem("tempPassengerDetails");
        
      
        localStorage.removeItem("redirectAfterLogin");
        localStorage.removeItem("tempPassengerDetails");
        
        if (redirectAfterLogin && tempPassengerDetails && user.role === "CUSTOMER") {
          try {
            const { passengerDetails, flightId, flight } = JSON.parse(tempPassengerDetails);
            localStorage.setItem("passengerDetails", JSON.stringify(passengerDetails));
            localStorage.setItem("selectedFlight", JSON.stringify(flight));
            navigate(`/payment/${flightId}`);
            return;
          } catch (err) {
            console.error("Error processing temp booking data:", err);
          }
        }
        
   
        if (user.role === "CUSTOMER") {
          navigate("/");
        } else if (user.role === "OPERATOR") {
          navigate("/manage-flights");
        } else if (user.role === "ADMIN") {
          navigate("/manage-airlines");
        } else {
          setError("Unknown user role.");
        }
      }
    } catch (err) {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <h2 className="login-title">Login</h2>
      <form className="login-form" onSubmit={handleSubmit}>
        <div className="login-group">
          <label htmlFor="email" className="login-label">
            Email
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            required
            className="login-input"
            placeholder="Enter your email"
            autoComplete="username"
          />
          {fieldErrors.email && <div className="login-error">{fieldErrors.email}</div>}
        </div>
        <div className="login-group">
          <label htmlFor="password" className="login-label">
            Password
          </label>
          <input
            type="password"
            id="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            required
            className="login-input"
            placeholder="Enter your password"
            autoComplete="current-password"
          />
          {fieldErrors.password && <div className="login-error">{fieldErrors.password}</div>}
        </div>
        {error && <div className="login-error">{error}</div>}
        <button type="submit" className="login-btn" disabled={loading}>
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>
    </div>
  );
};

export default Login;
