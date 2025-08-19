import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./Payment.css";

const formatDateTime = (dt) => {
  if (!dt) return "";
  return dt.replace("T", " ").slice(0, 16);
};

const Payment = () => {
  const { flightId } = useParams();
  const navigate = useNavigate();
  const [flight, setFlight] = useState(null);
  const [passengerDetails, setPassengerDetails] = useState(null);
  const [paymentDetails, setPaymentDetails] = useState({
    cardHolderName: "",
    billingAddress: "",
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [processing, setProcessing] = useState(false);

  useEffect(() => {
  
    const storedFlight = localStorage.getItem("selectedFlight");
    const storedPassenger = localStorage.getItem("passengerDetails");

    if (!storedFlight || !storedPassenger) {
      setError("Booking information not found. Please start over.");
      setLoading(false);
      return;
    }

    try {
      setFlight(JSON.parse(storedFlight));
      setPassengerDetails(JSON.parse(storedPassenger));
    } catch (err) {
      setError("Invalid booking data. Please start over.");
    }
    setLoading(false);
  }, [flightId]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setPaymentDetails((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  
  const handleSessionExpired = () => {
   
    localStorage.removeItem("selectedFlight");
    localStorage.removeItem("passengerDetails");
    

    navigate("/bookings", { 
      state: { 
        message: "Your session has expired. Please try your booking again.",
        isError: true
      },
      replace: true
    });
  };

  const handlePayment = async (e) => {
    e.preventDefault();
    setProcessing(true);
    setError("");

    let currentUser = JSON.parse(localStorage.getItem("user"));
    if (!currentUser) {
      setError("You must be logged in to complete the booking.");
      setProcessing(false);
      localStorage.setItem("redirectAfterLogin", window.location.pathname);
      navigate("/login");
      return;
    }

    try {
      // Razorpay configuration
      const options = {
        key: "rzp_test_pailMbyRNMgdZC", 
        amount: flight.price * 100, 
        currency: "INR",
        name: "TravAir",
        description: `Flight Booking - ${flight.source} to ${flight.destination}`,
        image: "https://example.com/your_logo.png", 
        order_id: "",
        handler: async function (response) {
 
          try {
          
            const passengerData = {
              firstName: passengerDetails.firstName,
              lastName: passengerDetails.lastName,
              email: passengerDetails.email,
              phone: passengerDetails.phone,
              passportNumber: passengerDetails.passportNumber,
              dateOfBirth: passengerDetails.dateOfBirth,
              gender: passengerDetails.gender,
              seatPreference: passengerDetails.seatPreference,
            };

         
            const paymentData = {
              amount: flight.price,
              method: "Razorpay",
              status: "PAID",
              razorpayPaymentId: response.razorpay_payment_id,
              razorpayOrderId: response.razorpay_order_id,
              razorpaySignature: response.razorpay_signature,
            };

       
            const makeBookingRequest = async (token) => {
              return fetch("http://localhost:8080/api/bookings", {
                method: "POST",
                headers: {
                  "Content-Type": "application/json",
                  Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify({
                  user: { id: currentUser.id },
                  flight: { id: flight.id },
                  passenger: passengerData,
                  payment: paymentData,
                  bookingDate: new Date().toISOString(),
                  status: "CONFIRMED",
                }),
              });
            };
            
       
            const bookingRes = await makeBookingRequest(currentUser.token);
            
         
            if (bookingRes.status === 401) {
              handleSessionExpired();
              setProcessing(false);
              return;
            }

         
            const responseText = await bookingRes.text();
            console.log("Raw booking response:", responseText);
            
            let booking;
            try {
              
              booking = JSON.parse(responseText);
              console.log("Parsed booking response:", booking);
              
              
              if (booking?.id) {
                console.log("Booking created successfully:", booking);
     
                localStorage.removeItem("selectedFlight");
                localStorage.removeItem("passengerDetails");
           
                navigate("/bookings", {
                  state: {
                    message: `Booking completed successfully! Your booking ID is: ${booking.id}. Payment ID: ${response.razorpay_payment_id}`,
                  },
                  replace: true
                });
                return; 
              }
              
            
              if (booking?.message) {
                throw new Error(booking.message);
              }
              
          
              if (booking?.errors) {
                const errorMessages = Object.values(booking.errors).flat().join(", ");
                throw new Error(`Validation error: ${errorMessages}`);
              }
              
            } catch (parseError) {
              console.error("Error parsing booking response:", parseError);
          
              if (bookingRes.ok) {
                throw new Error(`Unexpected response: ${responseText}`);
              }
       
            }

            console.error("Booking creation failed. Status:", bookingRes.status, bookingRes.statusText);
            console.error("Response headers:", Object.fromEntries([...bookingRes.headers.entries()]));
            
          
            let errorMessage = "Failed to confirm booking. ";
            if (bookingRes.status === 400) errorMessage += "Invalid request data. ";
            else if (bookingRes.status === 401) errorMessage += "Please login again. ";
            else if (bookingRes.status === 403) errorMessage += "You don't have permission to create this booking. ";
            else if (bookingRes.status === 404) errorMessage += "Flight not found. ";
            else if (bookingRes.status >= 500) errorMessage += "Server error. Please try again later. ";
            
            errorMessage += `Please check your bookings or contact support with payment ID: ${response.razorpay_payment_id}`;
            throw new Error(errorMessage);

          } catch (err) {
            console.error("Error in booking process:", err);
            setError(`Booking status: ${err.message || 'Unknown error occurred. '} ` +
                    'Your payment was successful. Please check your bookings or contact support with the payment ID: ' +
                    response.razorpay_payment_id);
            setProcessing(false);
          }
        },
        prefill: {
          name: `${passengerDetails.firstName} ${passengerDetails.lastName}`,
          email: passengerDetails.email,
          contact: passengerDetails.phone,
        },
        notes: {
          address: paymentDetails.billingAddress,
        },
        theme: {
          color: "#007bff",
        },
      };

    
      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (err) {
      setError("Payment initialization failed. Please try again.");
    } finally {
      setProcessing(false);
    }
  };

  if (loading)
    return (
      <div className="dashboard-container">Loading payment details...</div>
    );
  if (error)
    return (
      <div className="dashboard-container" style={{ color: "red" }}>
        {error}
      </div>
    );
  if (!flight || !passengerDetails)
    return (
      <div className="dashboard-container">Booking information not found</div>
    );

  return (
    <div className="dashboard-container">
      <h1>Payment & Booking Confirmation</h1>


      <div
        style={{
          background: "#f8f9fa",
          padding: "2rem",
          borderRadius: "8px",
          marginBottom: "2rem",
          border: "1px solid #dee2e6",
        }}
      >
        <h2>Booking Summary</h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "2rem",
          }}
        >
      
          <div>
            <h3>Flight Details</h3>
            <div style={{ marginBottom: "1rem" }}>
              <strong>Airline:</strong> {flight.airline?.name || "-"}
            </div>
            <div style={{ marginBottom: "1rem" }}>
              <strong>Flight Number:</strong> {flight.flightNumber || "-"}
            </div>
            <div style={{ marginBottom: "1rem" }}>
              <strong>Route:</strong> {flight.source} → {flight.destination}
            </div>
            <div style={{ marginBottom: "1rem" }}>
              <strong>Departure:</strong> {formatDateTime(flight.departureTime)}
            </div>
            <div style={{ marginBottom: "1rem" }}>
              <strong>Arrival:</strong> {formatDateTime(flight.arrivalTime)}
            </div>
          </div>

          <div>
            <h3>Passenger Details</h3>
            <div style={{ marginBottom: "1rem" }}>
              <strong>Name:</strong> {passengerDetails.firstName}{" "}
              {passengerDetails.lastName}
            </div>
            <div style={{ marginBottom: "1rem" }}>
              <strong>Email:</strong> {passengerDetails.email}
            </div>
            <div style={{ marginBottom: "1rem" }}>
              <strong>Phone:</strong> {passengerDetails.phone}
            </div>
            <div style={{ marginBottom: "1rem" }}>
              <strong>Passport:</strong> {passengerDetails.passportNumber}
            </div>
            <div style={{ marginBottom: "1rem" }}>
              <strong>Seat Preference:</strong>{" "}
              {passengerDetails.seatPreference || "No Preference"}
            </div>
          </div>
        </div>

        <div
          style={{
            marginTop: "2rem",
            padding: "1rem",
            background: "#e9ecef",
            borderRadius: "4px",
            textAlign: "center",
          }}
        >
          <h3>Total Amount: ₹{flight.price}</h3>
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
        <h2>Payment Information</h2>
        <form onSubmit={handlePayment}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "1rem",
              marginBottom: "1rem",
            }}
          >
            <div>
              <label htmlFor="cardHolderName">Card Holder Name *</label>
              <input
                type="text"
                id="cardHolderName"
                name="cardHolderName"
                value={paymentDetails.cardHolderName}
                onChange={handleInputChange}
                required
                placeholder="John Doe"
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
              <label htmlFor="billingAddress">Billing Address *</label>
              <input
                type="text"
                id="billingAddress"
                name="billingAddress"
                value={paymentDetails.billingAddress}
                onChange={handleInputChange}
                required
                placeholder="Enter your billing address"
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
              marginTop: "2rem",
              textAlign: "center",
              padding: "1rem",
              background: "#f8f9fa",
              borderRadius: "4px",
              border: "1px solid #dee2e6",
            }}
          >
            <p
              style={{
                margin: "0 0 1rem 0",
                fontSize: "0.9rem",
                color: "#6c757d",
              }}
            >
              <strong>Secure Payment:</strong> Your payment will be processed
              securely through Razorpay.
            </p>
            <button
              type="submit"
              disabled={processing}
              style={{
                padding: "0.75rem 2rem",
                fontSize: "1.1rem",
                borderRadius: "6px",
                border: "none",
                background: processing ? "#6c757d" : "#28a745",
                color: "#fff",
                fontWeight: "bold",
                cursor: processing ? "not-allowed" : "pointer",
                minWidth: "200px",
              }}
            >
              {processing
                ? "Processing..."
                : "Pay ₹" + flight.price + " & Book"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Payment;
