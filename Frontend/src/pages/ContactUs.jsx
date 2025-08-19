import React, { useState } from "react";
import "./ContactUs.css";

const ContactUs = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState(null);
  const [fieldErrors, setFieldErrors] = useState({});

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
    
    if (name === 'message') {
      if (!value.trim()) {
        errors.message = 'Message is required';
      } else if (value.trim().length < 10) {
        errors.message = 'Message must be at least 10 characters long';
      } else if (value.trim().length > 1000) {
        errors.message = 'Message must not exceed 1000 characters';
      }
    }
    
    return errors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
    
    // Clear field error when user starts typing
    if (fieldErrors[name]) {
      setFieldErrors({ ...fieldErrors, [name]: '' });
    }
  };

  const validateForm = () => {
    const errors = {};
    
    // Validate all fields
    const nameErrors = validateField('name', form.name);
    const emailErrors = validateField('email', form.email);
    const messageErrors = validateField('message', form.message);
    
    Object.assign(errors, nameErrors, emailErrors, messageErrors);
    
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    
    // Validate form before submission
    if (!validateForm()) {
      return;
    }
    try {
      const response = await fetch(
        "http://localhost:8080/api/contact-messages",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        }
      );
      if (!response.ok) throw new Error("Failed to send message");
      setSubmitted(true);
    } catch (err) {
      setError(
        "There was a problem sending your message. Please try again later."
      );
    }
  };

  return (
    <div className="contact-container">
      <h2 className="contact-title">Contact Us</h2>
      {submitted ? (
        <div className="contact-success">
          Thank you for contacting us! We'll get back to you soon.
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="contact-form">
          {error && <div className="contact-error">{error}</div>}
          <div className="contact-group">
            <label htmlFor="name" className="contact-label">
              Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={form.name}
              onChange={handleChange}
              required
              className="contact-input"
              placeholder="Enter your name"
            />
            {fieldErrors.name && <div className="contact-error">{fieldErrors.name}</div>}
          </div>
          <div className="contact-group">
            <label htmlFor="email" className="contact-label">
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
              className="contact-input"
              placeholder="Enter your email"
            />
            {fieldErrors.email && <div className="contact-error">{fieldErrors.email}</div>}
          </div>
          <div className="contact-group">
            <label htmlFor="message" className="contact-label">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              value={form.message}
              onChange={handleChange}
              required
              rows={4}
              className="contact-input"
              placeholder="Enter your message"
            />
            {fieldErrors.message && <div className="contact-error">{fieldErrors.message}</div>}
          </div>
          <button type="submit" className="contact-btn">
            Send Message
          </button>
        </form>
      )}
      <div className="contact-info">
        <h4>Other ways to reach us:</h4>
        <p>Email: support@travair.com</p>
        <p>Phone: +1 (800) 123-4567</p>
        <p>Address: 123 Aviation Street, Sky City, SC 12345</p>
      </div>
    </div>
  );
};

export default ContactUs;
