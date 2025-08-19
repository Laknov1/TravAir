import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";

const testimonials = [
  {
    name: "Amit Sharma",
    text: "TravAir made booking my flight so easy and hassle-free. Highly recommended!",
    location: "Delhi, India",
  },
  {
    name: "Priya Singh",
    text: "Great customer service and smooth payment process. Will use again!",
    location: "Mumbai, India",
  },
  {
    name: "Rahul Verma",
    text: "Loved the live flight tracking feature. Very useful for frequent flyers.",
    location: "Bangalore, India",
  },
  {
    name: "Sneha Patel",
    text: "The best flight booking experience I've had so far. Thank you TravAir!",
    location: "Ahmedabad, India",
  },
];

function TestimonialSlideshow() {
  const [index, setIndex] = useState(0);

  // Automatic slideshow
  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % testimonials.length);
    }, 4000); // Change slide every 4 seconds
    return () => clearInterval(timer);
  }, []);

  const nextTestimonial = () => setIndex((index + 1) % testimonials.length);
  const prevTestimonial = () =>
    setIndex((index - 1 + testimonials.length) % testimonials.length);

  return (
    <div className="testimonial-slideshow">
      <h3>What Our Customers Say</h3>
      <div className="testimonial-nav-row">
        <button className="testimonial-nav-btn" onClick={prevTestimonial}>
          {"<"}
        </button>
        <div className="testimonial-content">
          <p className="testimonial-text">"{testimonials[index].text}"</p>
          <p>
            <span className="testimonial-author">
              {testimonials[index].name}
            </span>
            <br />
            <span className="testimonial-location">
              {testimonials[index].location}
            </span>
          </p>
        </div>
        <button className="testimonial-nav-btn" onClick={nextTestimonial}>
          {">"}
        </button>
      </div>
      <div className="testimonial-dots">
        {testimonials.map((_, i) => (
          <span
            key={i}
            className={`testimonial-dot${i === index ? " active" : ""}`}
            onClick={() => setIndex(i)}
          >
            •
          </span>
        ))}
      </div>
    </div>
  );
}

const Home = () => {
  const [form, setForm] = useState({ source: "", destination: "", date: "" });
  const partnersListRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const list = partnersListRef.current;
    if (!list) return;

    let scrollStep = 1;
    let scrollDelay = 16;
    let animationFrame;

    function autoScroll() {
      if (list.scrollLeft >= list.scrollWidth / 2) {
        list.scrollLeft = 0;
      } else {
        list.scrollLeft += scrollStep;
      }
      animationFrame = setTimeout(autoScroll, scrollDelay);
    }

    autoScroll();
    return () => clearTimeout(animationFrame);
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const params = new URLSearchParams({
      source: form.source,
      destination: form.destination,
      date: form.date,
    }).toString();
    navigate(`/flights?${params}`);
  };

  const partners = [
    {
      name: "IndiGo",
      logo: "https://whatthelogo.com/storage/logos/indigo-300433.png",
    },
    {
      name: "Air India",
      logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR5K9GkjE7b0_NT0NiXSYhHVSrqElEZnL0veQ&s",
    },
    {
      name: "SpiceJet",
      logo: "https://cdn-1.webcatalog.io/catalog/spicejet/spicejet-icon-filled-256.png?v=1751244533401",
    },
    {
      name: "Vistara",
      logo: "https://brandeps.com/logo-download/V/Vistara-logo-01.png",
    },
    {
      name: "AirAsia",
      logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/52/AirAsia_Logo.svg/2560px-AirAsia_Logo.svg.png",
    },
    {
      name: "Go First",
      logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRhhbRWH6ZUDU1CsHkNDlX8t_q4YzQyysOkFw&s",
    },
    {
      name: "Akasa Air",
      logo: "https://lirp.cdn-website.com/18665353/dms3rep/multi/opt/Akasa+Air+-+Vertical+Logo-640w.jpg",
    },
    {
      name: "Alliance Air",
      logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSY5HZiW0Imj7Bkkh4gP54H8u9mzssEoUNq3g&s",
    },
  ];

  return (
    <div className="home-container">
      <h2 className="form-title">Book a Flight</h2>
      <form className="search-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="source" className="form-label">
            From
          </label>
          <input
            type="text"
            id="source"
            name="source"
            placeholder="Source"
            value={form.source}
            onChange={handleChange}
            required
            className="form-input"
          />
        </div>
        <button
          type="button"
          className="swap-btn"
          onClick={() =>
            setForm((f) => ({
              ...f,
              source: f.destination,
              destination: f.source,
            }))
          }
          aria-label="Swap source and destination"
        >
          &#8646;
        </button>
        <div className="form-group">
          <label htmlFor="destination" className="form-label">
            To
          </label>
          <input
            type="text"
            id="destination"
            name="destination"
            placeholder="Destination"
            value={form.destination}
            onChange={handleChange}
            required
            className="form-input"
          />
        </div>
        <div className="form-group">
          <label htmlFor="date" className="form-label">
            Departure Date
          </label>
          <input
            type="date"
            id="date"
            name="date"
            value={form.date}
            onChange={handleChange}
            required
            className="form-input"
          />
        </div>
        <button type="submit" className="search-btn">
          Search
        </button>
      </form>
      <div className="partners-section">
        <h3>Featured Partners</h3>
        <div className="partners-list" ref={partnersListRef}>
          {partners.map((partner, idx) => (
            <div className="partner-card" key={idx + partner.name}>
              <img
                src={partner.logo}
                alt={partner.name}
                className="partner-logo"
              />
              <span>{partner.name}</span>
            </div>
          ))}
          {partners.map((partner, idx) => (
            <div className="partner-card" key={"dup" + idx + partner.name}>
              <img
                src={partner.logo}
                alt={partner.name}
                className="partner-logo"
              />
              <span>{partner.name}</span>
            </div>
          ))}
        </div>
      </div>
      <div>
        <TestimonialSlideshow />
      </div>
    </div>
  );
};

export default Home;
