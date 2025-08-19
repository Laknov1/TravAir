import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import "./App.css";
import AdminDashboard from "./pages/AdminDashboard";
import Bookings from "./pages/Bookings";
import ContactUs from "./pages/ContactUs";
import CustomerDashboard from "./pages/CustomerDashboard";
import FlightDetails from "./pages/FlightDetails";
import Flights from "./pages/Flights";
import Home from "./pages/Home";
import LiveFlightMap from "./pages/LiveFlightMap";
import Login from "./pages/Login";
import ManageFlights from "./pages/ManageFlights";
import OperatorDashboard from "./pages/OperatorDashboard";
import Payment from "./pages/Payment";
import Profile from "./pages/Profile";
import Signup from "./pages/Signup";
import Footer from "./shared/Footer";
import Navbar from "./shared/Navbar";
import AboutUs from "./pages/AboutUs";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/bookings" element={<Bookings />} />
        <Route path="/flights" element={<Flights />} />
        <Route path="/flight/:flightId" element={<FlightDetails />} />
        <Route path="/payment/:flightId" element={<Payment />} />
        <Route path="/manage-flights" element={<ManageFlights />} />
        <Route path="/about" element={<AboutUs />} />
        <Route
          path="/manage-airlines"
          element={<AdminDashboard section="airlines" />}
        />
        <Route
          path="/manage-operators"
          element={<AdminDashboard section="operators" />}
        />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/contact" element={<ContactUs />} />
        <Route path="/live-flight-map" element={<LiveFlightMap />} />
        <Route path="/dashboard/customer" element={<CustomerDashboard />} />
        <Route path="/dashboard/operator" element={<OperatorDashboard />} />
        <Route path="/dashboard/admin" element={<AdminDashboard />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
