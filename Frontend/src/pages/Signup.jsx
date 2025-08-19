import React, { useState } from "react";
import "./Signup.css";

const Signup = () => {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [message, setMessage] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const validateField = (name, value) => {
    const errors = {};
    
    if (name === 'name') {
      const nameRegex = /^[a-zA-Z\s]+$/;
      if (!value.trim()) {
        errors.name = 'Name is required';
      } else if (value.trim().length < 2) {
        errors.name = 'Name must be at least 2 characters long';
      } else if (!nameRegex.test(value)) {
        errors.name = 'Name can only contain letters and spaces';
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
    
    if (name === 'password') {
      if (!value) {
        errors.password = 'Password is required';
      } else if (value.length < 8) {
        errors.password = 'Password must be at least 8 characters long';
      } else if (!/(?=.*[a-z])/.test(value)) {
        errors.password = 'Password must contain at least one lowercase letter';
      } else if (!/(?=.*[A-Z])/.test(value)) {
        errors.password = 'Password must contain at least one uppercase letter';
      } else if (!/(?=.*\d)/.test(value)) {
        errors.password = 'Password must contain at least one number';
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
  };

  const validateForm = () => {
    const errors = {};
    
   
    const nameErrors = validateField('name', form.name);
    const emailErrors = validateField('email', form.email);
    const passwordErrors = validateField('password', form.password);
    
    Object.assign(errors, nameErrors, emailErrors, passwordErrors);
    
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    
  
    if (!validateForm()) {
      return;
    }
    
    setLoading(true);
    try {
      const response = await fetch("http://localhost:8080/api/users/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, role: "CUSTOMER" }),
      });
      if (response.ok) {
        setMessage("Signup successful! You can now log in.");
        setForm({ name: "", email: "", password: "" });
      } else {
        const data = await response.json();
        setMessage(data.message || "Signup failed.");
      }
    } catch (error) {
      setMessage("Error connecting to server.");
    }
    setLoading(false);
  };

  return (
    <div className="signup-container">
      <h1 className="signup-title">Sign Up</h1>
      <form className="signup-form" onSubmit={handleSubmit}>
        <div className="signup-group">
          <label className="signup-label">Name</label>
          <input
            className="signup-input"
            name="name"
            value={form.name}
            onChange={handleChange}
            required
          />
          {fieldErrors.name && <div className="signup-error">{fieldErrors.name}</div>}
        </div>
        <div className="signup-group">
          <label className="signup-label">Email</label>
          <input
            className="signup-input"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            required
          />
          {fieldErrors.email && <div className="signup-error">{fieldErrors.email}</div>}
        </div>
        <div className="signup-group">
          <label className="signup-label">Password</label>
          <input
            className="signup-input"
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
            required
          />
          {fieldErrors.password && <div className="signup-error">{fieldErrors.password}</div>}
        </div>
        {message && (
          <div className={message.includes("success") ? "" : "signup-error"}>
            {message}
          </div>
        )}
        <button className="signup-btn" type="submit" disabled={loading}>
          {loading ? "Signing up..." : "Sign Up"}
        </button>
      </form>
    </div>
  );
};

export default Signup;
